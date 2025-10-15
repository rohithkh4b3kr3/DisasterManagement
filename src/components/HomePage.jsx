import React from "react";
import { Link } from "react-router-dom";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import { motion } from "framer-motion";

const announcements = [
  "Flood Safety Training in Assam - 2025",
  "Fire Drill & Awareness in Delhi - 2025",
  "Community Health & First Aid Workshop in Kerala - 2025",
  "Cyclone Readiness Camp in Odisha - 2025",
];

const stats = [
  { label: "Total Trainings", value: 1200 },
  { label: "Participants", value: 45000 },
  { label: "States Covered", value: 28 },
];

const awarenessData = [
  { name: "Flood Safety", value: 35 },
  { name: "Fire Safety", value: 25 },
  { name: "First Aid", value: 20 },
  { name: "Cyclone Prep", value: 10 },
  { name: "Others", value: 10 },
];

const growthData = [
  { year: 2020, trainings: 300 },
  { year: 2021, trainings: 600 },
  { year: 2022, trainings: 900 },
  { year: 2023, trainings: 1100 },
  { year: 2024, trainings: 1200 },
];

const COLORS = ["#34D399", "#F87171", "#60A5FA", "#A78BFA", "#FACC15"];

const latestInitiatives = [
  {
    title: "Smart Flood Alert App",
    desc: "NDMA’s cutting-edge mobile app delivers real-time flood alerts using satellite imagery and predictive AI models. The platform connects citizens with local disaster response teams, ensuring early evacuation and minimizing damage in high-risk flood zones across Assam, Bihar, and Odisha.",
  },
  {
    title: "Fire Safety in Schools",
    desc: "Under the ‘Safe Schools Mission,’ NDMA has implemented nationwide annual fire safety audits and mock drills. Teachers and students are trained to handle small-scale fire incidents through practical sessions, strengthening emergency readiness in both rural and urban educational institutions.",
  },
  {
    title: "Cyclone Early Warning Network",
    desc: "In collaboration with the Indian Meteorological Department (IMD), NDMA has launched an integrated early warning network across coastal states. The system combines satellite forecasting, community alerts, and drone-assisted assessments to enhance accuracy and reduce evacuation time during cyclones.",
  },
  ]

const volunteers = [
  {
    name: "Priya Singh",
    role: "Disaster Relief Volunteer",
    impact:
      "A certified first responder from Assam, Priya has been a core part of NDMA’s flood preparedness initiatives. Over the last 3 years, she has trained more than 800 villagers in flood safety, emergency evacuation, and first aid procedures. Her community-driven workshops have significantly improved local readiness and reduced response times during seasonal floods.",
  },
  
  {
    name: "Sneha Iyer",
    role: "Community Trainer",
    impact:
      "Based in Tamil Nadu, Sneha leads NDMA’s coastal awareness campaigns. She has organized cyclone preparedness drills in 12 coastal villages, training fishermen, students, and women’s self-help groups. Through her efforts, local communities have established early warning communication channels and safe shelter practices, saving countless lives during recent storms.",
  },
  {
    name: "Arun Patel",
    role: "Youth Disaster Awareness Coordinator",
    impact:
      "Arun mobilizes youth volunteers across Gujarat through NDMA’s ‘Safe Schools and Neighborhoods’ initiative. He has coordinated multiple mock drills, tree-planting drives, and climate education sessions. His focus on youth leadership has fostered a strong network of community responders ready to act during emergencies.",
  },
 
];

const helplines = [
  { name: "National Emergency", number: "112" },
  { name: "Fire Service", number: "101" },
  { name: "Ambulance", number: "102" },
  { name: "Disaster Helpline", number: "1078" },
];

const faqs = [
  {
    q: "How to prepare for floods?",
    a: "Store essentials, move valuables to higher ground, and follow official alerts.",
  },
  {
    q: "What to do during a fire?",
    a: "Stay low, cover your nose, use stairs, and call emergency services immediately.",
  },
  {
    q: "How can I volunteer?",
    a: "Register through NDMA’s portal or contact your nearest District Disaster Management office.",
  },
  {
    q: "Where can I access training materials?",
    a: "Visit the Resources section on NDMA’s website for guides and videos.",
  },
];

const preparednessTips = [
  "Keep an emergency kit with food, water, and medical supplies.",
  "Identify and memorize evacuation routes in your area.",
  "Stay calm and listen to authorized alerts during emergencies.",
  "Help neighbors who may need assistance in disasters.",
];



const HomePage = () => {
  return (
    <div className="bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Announcement Bar */}
      <div className= "bg-black/70 py-3 overflow-hidden shadow-md">
        <div className="whitespace-nowrap animate-marquee-slow text-lg font-semibold text-green-100">
          {announcements.map((item, idx) => (
            <span key={idx} className="mx-12">{item}</span>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <header className="relative text-center py-50 bg-cover bg-center">
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 max-w-4xl mx-auto px-6"
        >
          <h1 className="text-4xl md:text-6xl font-semibold text-green-400 leading-tight">
            Empowering Communities, Saving Lives
          </h1>
          <p className="mt-6 text-gray-300 text-lg leading-relaxed">
            Building a resilient India through awareness, training, and disaster preparedness.
          </p>
          <Link to="/trainings">
            <button className="mt-10 px-10 py-3 bg-green-900 hover:bg-green-800 rounded-full font-semibold shadow-lg transition-transform hover:scale-105">
              Explore Programs
            </button>
          </Link>
        </motion.div>
      </header>

      {/* Stats */}
      <section className="py-20 bg-gray-900/70 backdrop-blur-md">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
          {stats.map(({ label, value }, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-green-400/20 text-center shadow-lg"
            >
              <h3 className="text-green-400 text-4xl font-bold mb-2">
                {value.toLocaleString()}
              </h3>
              <p className="text-gray-300 font-medium">{label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Analytics */}
      <section className="py-20 px-8 bg-gray-950">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl font-bold text-green-400 mb-6">
              Awareness Program Breakdown
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={awarenessData} cx="50%" cy="50%" outerRadius={120} dataKey="value">
                  {awarenessData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl font-bold text-green-400 mb-6">
              Training Progress Over Years
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={growthData}>
                <XAxis dataKey="year" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip />
                <Line type="monotone" dataKey="trainings" stroke="#34D399" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </section>

      {/* Initiatives */}
      <section className="py-24 bg-gray-900 px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-14 text-green-400">
            Latest NDMA Initiatives
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {latestInitiatives.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
                className="bg-gray-800 p-8 rounded-2xl border border-green-400/20 shadow-lg hover:shadow-green-500/10"
              >
                <h3 className="text-2xl font-semibold text-green-400 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

        {/* Volunteer Spotlight */}
<section className="py-16 bg-gray-950 px-6 md:px-10">
  <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-green-400">
    Volunteer Spotlight
  </h2>

  <div className="max-w-6xl mx-auto space-y-10">
    {volunteers.map((vol, idx) => (
      <motion.div
        key={idx}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.4 }}
        className={`flex flex-col md:flex-row items-center gap-6 bg-gray-900/80 p-6 rounded-xl border border-green-400/20 shadow-md ${
          idx % 2 === 1 ? "md:flex-row-reverse" : ""
        }`}
      >
        {/* Profile Icon */}
        <div className="flex-shrink-0 w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-3xl font-bold text-green-400">
          {vol.name.charAt(0)}
        </div>

        {/* Details */}
        <div className="text-center md:text-left">
          <h3 className="text-xl font-semibold text-green-400 mb-1">
            {vol.name}
          </h3>
          <p className="text-gray-400 text-sm italic">{vol.role}</p>
          <p className="mt-3 text-gray-300 text-sm leading-relaxed">
            {vol.impact}
          </p>
        </div>
      </motion.div>
    ))}
  </div>
</section>


      {/* Helplines */}
      <section className="py-20 bg-gray-900 text-center">
        <h2 className="text-4xl font-bold mb-10 text-green-400">
          Emergency Helplines
        </h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
          {helplines.map((h, idx) => (
            <div
              key={idx}
              className="bg-gray-800 rounded-2xl p-8 border border-green-400/20 shadow-lg"
            >
              <h3 className="text-xl text-green-400 font-bold mb-2">
                {h.name}
              </h3>
              <p className="text-4xl font-extrabold text-white">{h.number}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Preparedness Tips */}
<section className="py-20 bg-gray-950 px-8">
  <div className="max-w-6xl mx-auto text-center">
    <h2 className="text-3xl md:text-4xl font-bold mb-10 text-green-400">
      Preparedness Tips
    </h2>

    <div className="grid md:grid-cols-2 gap-6 text-left max-w-3xl mx-auto">
      {preparednessTips.map((tip, idx) => (
        <motion.div
          key={idx}
          whileHover={{ scale: 1.02, x: 5 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="flex items-start gap-4 bg-gray-900/60 p-4 rounded-lg border border-green-400/10 shadow hover:border-green-400/30 transition"
        >
          <div className="text-green-400 text-2xl mt-1">-</div>
          <p className="text-gray-300 text-base leading-relaxed">{tip}</p>
        </motion.div>
      ))}
    </div>
  </div>
</section>


      

      {/* FAQ */}
      <section className="py-24 bg-gray-950 px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-green-400 text-left mb-10">
            FAQ
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="bg-gray-800 p-6 rounded-2xl border border-green-400/30 shadow cursor-pointer"
              >
                <summary className="font-semibold text-green-400 text-lg">
                  {faq.q}
                </summary>
                <p className="mt-3 text-gray-300">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-t from-green-700/10 to-transparent text-center">
        <h2 className="text-4xl font-extrabold mb-4 text-green-400">
          Join the Movement for a Safer India
        </h2>
        <p className="max-w-2xl mx-auto text-gray-300 text-lg mb-8">
          Volunteer, participate, or help spread awareness to strengthen India’s resilience.
        </p>
        <Link to="/get-involved">
          <button className="px-8 py-3 bg-green-900 hover:bg-green-700 rounded-full font-semibold shadow-lg transition-transform hover:scale-105">
            Register to Volunteer
          </button>
        </Link>
      </section>

      {/* Footer
      <footer className="bg-gray-950 border-t border-green-500/40 py-8 text-center text-gray-400 text-sm">
        © 2025 National Disaster Management Authority | Empowering a Safer India
      </footer> */}
    </div>
  );
};

export default HomePage;
