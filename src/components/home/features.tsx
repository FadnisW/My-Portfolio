import { Container } from '../ui/container';
import { Shield, Globe, Cpu, Lock, Rocket, Award } from 'lucide-react';

const features = [
  {
    name: 'Advanced Defense Systems',
    description: 'Cutting-edge military technologies engineered for maximum operational effectiveness and precision.',
    icon: Shield,
  },
  {
    name: 'Global Security Solutions',
    description: 'Comprehensive security frameworks designed to protect nations and critical infrastructure worldwide.',
    icon: Globe,
  },
  {
    name: 'AI-Powered Intelligence',
    description: 'Advanced artificial intelligence systems that enhance situational awareness and decision-making capabilities.',
    icon: Cpu,
  },
  {
    name: 'Cybersecurity Protection',
    description: 'Robust digital defense mechanisms safeguarding against evolving cyber threats and vulnerabilities.',
    icon: Lock,
  },
  {
    name: 'Aerospace Innovation',
    description: 'Revolutionary aerospace technologies pushing the boundaries of air and space defense capabilities.',
    icon: Rocket,
  },
  {
    name: 'Quality Excellence',
    description: 'Uncompromising commitment to quality, reliability, and performance in every solution we deliver.',
    icon: Award,
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-gray-950">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold leading-7 text-blue-500">CAPABILITIES</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Advanced Technologies for Defense Excellence
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-300">
            Our cutting-edge solutions deliver unprecedented capabilities across all domains of warfare,
            ensuring strategic advantage and operational superiority.
          </p>
        </div>
        
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.name} className="group relative bg-gray-900 rounded-lg p-6 border border-blue-900/20 hover:border-blue-500/30 transition-all duration-300 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)]">
              <div className="mb-5">
                <span className="inline-flex items-center justify-center rounded-md bg-blue-950 p-3 shadow-lg ring-1 ring-blue-500/20 group-hover:bg-blue-900 transition-colors">
                  <feature.icon className="h-6 w-6 text-blue-400" aria-hidden="true" />
                </span>
              </div>
              <h3 className="text-lg font-semibold leading-7 text-white">{feature.name}</h3>
              <p className="mt-2 text-base leading-7 text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
