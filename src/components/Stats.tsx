
import { useInView } from './ui/motion';

const Stats = () => {
  const { ref, isInView } = useInView();
  
  // Figures from the documented project record (see src/pages/PitchDeck.tsx).
  // Update these as new projects are delivered; keep them verifiable.
  const stats = [
    { value: '2023', label: 'Founded in Jaipur' },
    { value: '7+', label: 'Projects Delivered' },
    { value: '5', label: 'Sectors Served' },
    { value: '3+', label: 'Clients & Institutions' },
  ];

  return (
    <section className="bg-adhirachna-light py-16" ref={ref as React.RefObject<HTMLDivElement>}>
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center transition-all duration-700 delay-${index * 100} ${
                isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="text-4xl md:text-5xl font-bold text-adhirachna-green mb-2">
                {stat.value}
              </div>
              <div className="text-adhirachna-gray">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
