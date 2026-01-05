import { CLIENT_LOGOS } from '../data/portfolioData';

const ClientsSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-12">
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-12 animate-on-scroll">
          Trusted by Industry Leaders
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {CLIENT_LOGOS.map((client) => (
            <div
              key={client.name}
              className="flex items-center justify-center p-4 grayscale hover:grayscale-0 transition-all duration-300 animate-on-scroll"
            >
              <img
                src={client.src}
                alt={client.name}
                className="max-h-12 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
