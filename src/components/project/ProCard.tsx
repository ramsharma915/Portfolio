interface ProCardProps {
  card: {
    id: number | string;
    title: string;
    description: string;
    tags: string[];
    webapp: string;
  };
}

function ProCard({ card }: ProCardProps) {
  return (
    <div>
      {/* Header */}
      <div className="mb-8 pr-10">
        <p className="text-sm text-purple-400 font-medium mb-2">FEATURED PROJECT</p>
        <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white via-purple-200 to-purple-500 bg-clip-text text-transparent">{card.title}</h2>
        <div className="w-20 h-1 bg-purple-500 rounded-full mt-2" />
      </div>

      {/* Project Content */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* About */}
        <div className="md:col-span-2">
          <h3 className="text-xl font-semibold mb-3 text-white">About the Project</h3>
          <p className="text-gray-300 leading-7 text-sm md:text-base">{card.description}</p>

          {/* Project Overview */}
          <div className="mt-6">
            <h3 className="text-xl font-semibold mb-4 text-white">Project Overview</h3>

            <div className="grid sm:grid-cols-2 gap-3">
              <div className="border border-white/10 bg-white/5 rounded-xl p-4">
                <p className="text-purple-400 text-sm font-medium">Project Type</p>
                <p className="text-white mt-1">Web Application</p>
              </div>

              <div className="border border-white/10 bg-white/5 rounded-xl p-4">
                <p className="text-purple-400 text-sm font-medium">Responsive</p>
                <p className="text-white mt-1">Yes</p>
              </div>

              <div className="border border-white/10 bg-white/5 rounded-xl p-4">
                <p className="text-purple-400 text-sm font-medium">Development</p>
                <p className="text-white mt-1">Frontend</p>
              </div>

              <div className="border border-white/10 bg-white/5 rounded-xl p-4">
                <p className="text-purple-400 text-sm font-medium">Status</p>
                <p className="text-green-400 mt-1">Completed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Technologies */}
        <div className="border border-white/10 bg-white/5 rounded-2xl p-5 h-fit">
          <h3 className="text-xl font-semibold mb-5 text-white">Technologies</h3>

          <div className="flex flex-wrap gap-2">
            {card.tags.map((tag, index) => (
              <span key={index} className="px-3 py-2 rounded-lg text-sm bg-purple-500/10 border border-purple-500/40 text-purple-300 hover:bg-purple-500/20 transition">{tag}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-gray-400 text-sm">Interested in this project?</p>
          <p className="text-white font-medium">Check out the project and implementation.</p>
        </div>

        <a href={card.webapp} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 transition font-medium text-white text-center shadow-lg shadow-purple-500/20">
          View Project
        </a>
      </div>
    </div>
  );
}

export default ProCard;
