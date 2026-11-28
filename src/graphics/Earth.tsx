'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, Preload, useGLTF, PerformanceMonitor } from '@react-three/drei';
import CanvasLoader from './Loader';
import { detectQuality } from '@/hooks/useQuality';

const Earth = () => {
    const earth = useGLTF('/planet/scene.gltf');
    const { gl, scene, camera } = useThree();

    // Compile shaders and upload textures as soon as the model arrives (while the
    // section is still off screen), so the first visible frame is cheap.
    useEffect(() => {
        gl.compile(scene, camera);
        gl.render(scene, camera); // one draw uploads the textures
    }, [earth, gl, scene, camera]);

    return (
        <primitive
            object={earth.scene}
            scale={2.5}
            position-y={0}
            rotation-y={0}
        />
    );
};

export const EarthCanvas = ({ active = true }: { active?: boolean }) => {
    // DPR ceiling by device tier; PerformanceMonitor adapts live within that range.
    // Never render above the screen's own pixel density (a fixed dpr of 2 on a
    // 1x ultrawide drew 8.8 million pixels a frame), and at most 1.5x anywhere.
    const q = detectQuality();
    const device = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
    const ceiling = Math.min(device, q === 'high' ? 1.5 : q === 'med' ? 1.25 : 1);
    const [dpr, setDpr] = useState(ceiling);

    return (
        <Canvas
            shadows={false}
            // 'never' off screen: OrbitControls' autoRotate would otherwise keep
            // requesting frames even in 'demand' mode.
            frameloop={active ? 'always' : 'never'}
            dpr={dpr}
            gl={{ powerPreference: "high-performance", antialias: false, stencil: false, depth: true }}
            camera={{
                fov: 45,
                near: 0.1,
                far: 200,
                position: [-4, 3, 6],
            }}
        >
            {/* Step DPR down when frames lag, back up (capped at tier ceiling) when stable. */}
            <PerformanceMonitor
                onDecline={() => setDpr((d) => Math.max(1, Math.round((d - 0.5) * 10) / 10))}
                onIncline={() => setDpr((d) => Math.min(ceiling, Math.round((d + 0.5) * 10) / 10))}
            />
            <Suspense fallback={<CanvasLoader />}>
                <OrbitControls
                    autoRotate
                    enableZoom={false}
                    maxPolarAngle={Math.PI / 2}
                    minPolarAngle={Math.PI / 2}
                    autoRotateSpeed={1.5}
                />
                <Earth />
                <Preload all />
            </Suspense>
        </Canvas>
    );
};
