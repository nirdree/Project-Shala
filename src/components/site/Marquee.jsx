
const tagsA = [
  "React / Web", "Machine Learning", "IoT", "Deep Learning", "Mechanical", "Civil", "ENTC", "MBA", "MCA", "Diploma",
  "Robotics", "VLSI", "Cybersecurity", "Blockchain", "Data Science", "AIDS", "Mobile App", "ERP", "Cloud", "Drones",
];
const tagsB = [
  "Arduino", "Raspberry Pi", "Flutter", "Blockchain", "Research Paper", "Full-Stack SaaS",
  "Power Electronics", "Signal Processing", "PCB Design", "Computer Vision", "MERN", "FastAPI",
  "TensorFlow", "Solidity", "5G / RF", "Case Study", "Survey Paper", "Polytechnic", "ESP32", "Pixhawk",
];

function Row({ items, reverse = false }) {
  const dup = [...items, ...items];
  return (
    <div className="marquee py-2">
      <div className={`marquee-track ${reverse ? "marquee-track-rev" : ""}`}>
        {dup.map((t, i) => (
          <span key={i} className="pill">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-violet-400 to-blue-400" />
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="border-y border-white/10 bg-[#070a14]/70 backdrop-blur" data-testid="marquee">
      <Row items={tagsA} />
      <Row items={tagsB} reverse />
    </div>
  );
}
