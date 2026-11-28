'use client';

import { SectionWrapper } from '@/components/hoc';

function Credibility() {
    return (
        <div className="py-12 w-full">

            {/* 1. Leadership & Community */}
            <div className="mb-24">
                <SectionLabel>Leadership & Community</SectionLabel>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <RoleCard
                        role="Chairperson"
                        org="CSI Student Chapter (SIT, Nagpur)"
                        date="Dec 2024 – Jul 2025"
                        desc="Led the CSI Student Chapter with focus on innovation, collaboration, and technical skill development. Organized technical events, workshops, and hackathons."
                    />
                    <RoleCard
                        role="Vice Chair"
                        org="CSI Student Chapter (SIT, Nagpur)"
                        date="Jul 2024 – Nov 2024"
                        desc="Supported chapter leadership through coordination, event execution, and student engagement."
                    />
                    <RoleCard
                        role="Core Member"
                        org="IEEE Student Chapter"
                        date="Jun 2023 – May 2024"
                        desc="Contributed to technical initiatives, workshops, and collaborative learning activities."
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

                {/* Left Col: Education & Research */}
                <div className="space-y-16">
                    {/* Education */}
                    <div>
                        <SectionLabel>Education</SectionLabel>
                        <div className="pl-4 space-y-8">{/* Removed border for seamless look */}
                            <div>
                                <h4 className="font-display text-xl font-bold text-text-primary">B.Tech (Hons.) in Computer Science Engineering, Data Science</h4>
                                <p className="text-sm text-text-secondary mt-1">Symbiosis Institute of Technology, Nagpur</p>
                                <p className="font-mono text-xs text-text-muted mt-2">2022 – 2026 · Conferred 3 June 2026 · CGPA 7.78/10</p>
                            </div>
                        </div>
                    </div>

                    {/* Research */}
                    <div>
                        <SectionLabel>Research & Publications</SectionLabel>
                        <div className="mb-6">
                            <h4 className="text-lg text-text-primary font-display font-medium">1 Q1 Journal • 3 IEEE Papers • 2 Book Chapters • 1 Patent</h4>
                            <p className="text-xs text-text-muted mt-2 uppercase tracking-wide">Topics: Computer Vision, Federated Learning, Forecasting, Groundwater Analytics</p>
                        </div>
                        <ul className="space-y-3 pl-4">{/* Removed border for seamless look */}
                            <ListItem text="Journal paper — Springer Nature (Q1), 2026" />
                            <ListItem text="Conference papers — IEEE ICISCT 2024, Kookmin University (Scopus-indexed, 2 papers)" />
                            <ListItem text="Conference paper — IEEE ICPCT 2025, Amity University (Scopus-indexed)" />
                            <ListItem text="Patent — Indian application 202621033605, Groundwater Level Analysis and Prediction System Using Integrated ML and Time Series Analysis (co-inventor; filed Mar 2026, published May 2026)" />
                            <ListItem text="Book Chapter — Industry 4.0 Federated Learning (2025)" />
                            <ListItem text="Book Chapter — AI Forecasting for Renewable Energy (2025)" />
                        </ul>
                    </div>

                    {/* Awards */}
                    <div>
                        <SectionLabel>Awards & Recognition</SectionLabel>
                        <ul className="space-y-3 pl-4 border-l border-white/10">
                            <ListItem text="Winner — GDSC Hackathon (2023)" />
                            <ListItem text="3rd Place — BITS Pilani Web 3.0 Hackathon, with GigX (2025)" />
                            <ListItem text="3rd Place — IEEE Research Competition (2023)" />
                            <ListItem text="Top 5 — Hackronyx and CyberHack (2025)" />
                        </ul>
                    </div>
                </div>

                {/* Right Col: CERTIFICATIONS (2-TIER SYSTEM) */}
                <div>
                    <SectionLabel>Certifications & Credentials</SectionLabel>

                    {/* TIER 1: PRIMARY / ENTERPRISE CERTIFICATIONS */}
                    <div className="mb-12 pb-8">{/* Removed border for seamless look */}
                        <h4 className="font-mono text-xs text-accent-primary uppercase tracking-widest mb-6 flex items-center gap-2">
                            <span className="w-3 h-3 bg-accent-primary/30 rounded-sm"></span>
                            Enterprise Certifications
                        </h4>
                        <div className="space-y-6 pl-4">{/* Removed border for seamless look */}

                            {/* ServiceNow CAD */}
                            <div className="group">
                                <h5 className="text-text-primary font-display font-semibold text-base leading-tight group-hover:text-accent-primary transition-colors">
                                    ServiceNow Certified Application Developer (CAD)
                                </h5>
                                <div className="flex flex-col gap-1 mt-2">
                                    <p className="text-xs text-text-secondary">
                                        <span className="font-mono text-text-muted">Issued:</span> May 2025
                                    </p>
                                    <p className="text-xs text-text-secondary font-mono">
                                        <span className="text-text-muted">Credential ID:</span> 27153923
                                    </p>
                                </div>
                            </div>

                            {/* ServiceNow CSA */}
                            <div className="group">
                                <h5 className="text-text-primary font-display font-semibold text-base leading-tight group-hover:text-accent-primary transition-colors">
                                    ServiceNow Certified System Administrator (CSA)
                                </h5>
                                <div className="flex flex-col gap-1 mt-2">
                                    <p className="text-xs text-text-secondary">
                                        <span className="font-mono text-text-muted">Issued:</span> April 2025
                                    </p>
                                    <p className="text-xs text-text-secondary font-mono">
                                        <span className="text-text-muted">Credential ID:</span> 27027635
                                    </p>
                                </div>
                            </div>

                            {/* Red Hat */}
                            <div className="group">
                                <h5 className="text-text-primary font-display font-semibold text-base leading-tight group-hover:text-accent-primary transition-colors">
                                    Red Hat System Administration I (RHSA I)
                                </h5>
                                <div className="flex flex-col gap-1 mt-2">
                                    <p className="text-xs text-text-secondary">
                                        <span className="font-mono text-text-muted">Issued:</span> April 2024
                                    </p>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* TIER 2: SUPPORTING TECHNICAL CERTIFICATIONS */}
                    <div className="space-y-8 pl-4">{/* Removed border for seamless look */}

                        <CertGroup title="AI / ML & Accelerated Computing">
                            <ListItem text="NVIDIA — Fundamentals of Deep Learning (Dec 2023)" />
                            <ListItem text="NVIDIA — Fundamentals of Accelerated Computing with CUDA (Dec 2023)" />
                            <ListItem text="NVIDIA — Accelerating CUDA C Applications with Multiple GPUs (Apr 2024)" />
                        </CertGroup>

                        <CertGroup title="Cloud, Data & Infrastructure">
                            <ListItem text="AWS — Cloud and Cybersecurity Foundations" />
                            <ListItem text="Google Cloud Computing Foundations (Jul 2024)" />
                            <ListItem text="Google — Manage Kubernetes in Google Cloud (Jul 2024)" />
                            <ListItem text="Google — Cloud Data Engineer Path (Nov 2023)" />
                            <ListItem text="Infosys Springboard — Big Data 201 (Apache Spark, Hive)" />
                        </CertGroup>

                        <CertGroup title="Core Engineering Foundations">
                            <ListItem text="Oracle Database Foundations (Aug 2024)" />
                            <ListItem text="Oracle Java Fundamentals (Aug 2024)" />
                            <ListItem text="HackerRank SQL (Advanced)" />
                            <ListItem text="HackerRank Software Engineer Intern Certificate" />
                        </CertGroup>

                        {/* Additional Badges Summary */}
                        <div className="pt-4">{/* Removed border for seamless look */}
                            <p className="text-xs text-text-muted italic">
                                + Additional Google Cloud & ML Skill Badges (2023–2024)
                            </p>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
}

const RoleCard = ({ role, org, date, desc }: { role: string, org: string, date: string, desc: string }) => (
    <div className="p-6 rounded-sm transition-colors">{/* Removed bg and border for seamless look */}
        <h4 className="text-text-primary font-display font-medium text-lg leading-tight mb-2">{role}</h4>
        <p className="text-xs font-mono text-accent-primary mb-4">{org}</p>
        <p className="text-xs text-text-muted mb-4 font-mono">{date}</p>
        <p className="text-sm text-text-secondary leading-relaxed opacity-80">{desc}</p>
    </div>
);

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
    <p className="font-mono text-xs text-accent-primary tracking-widest uppercase mb-8 pl-4">{/* Removed border for seamless look */}
        {children}
    </p>
);

const CertGroup = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div>
        <h5 className="font-mono text-[10px] text-text-muted uppercase tracking-widest mb-4 opacity-70">{title}</h5>
        <ul className="space-y-3">{children}</ul>
    </div>
);

const ListItem = ({ text }: { text: string }) => (
    <li className="flex items-start gap-3 text-sm text-text-secondary">
        <span className="w-1.5 h-1.5 bg-white/10 rounded-full mt-1.5 flex-shrink-0" />
        {text}
    </li>
);

export const CredibilitySection = SectionWrapper(Credibility, "credibility");
