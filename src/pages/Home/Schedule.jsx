import React from "react";
import { motion } from "framer-motion";
import {
  FaCalendarDay,
  FaChalkboardTeacher,
  FaNetworkWired,
  FaAward,
} from "react-icons/fa";

const Schedule = () => {
  const days = [
    {
      day: "Day 1",
      date: "Dec 15, 2024",
      icon: <FaCalendarDay />,
      events: [
        { time: "10:00 AM", title: "Inauguration Ceremony", type: "Opening" },
        {
          time: "11:30 AM",
          title: "CEO Summit: Solar Industry Outlook",
          type: "Conference",
        },
        { time: "2:00 PM", title: "Exhibition Hall Opens", type: "Exhibition" },
        { time: "4:00 PM", title: "Networking Reception", type: "Networking" },
      ],
    },
    {
      day: "Day 2",
      date: "Dec 16, 2024",
      icon: <FaChalkboardTeacher />,
      events: [
        { time: "9:30 AM", title: "Technical Workshops", type: "Workshop" },
        {
          time: "11:00 AM",
          title: "Innovation Showcase",
          type: "Presentation",
        },
        {
          time: "2:00 PM",
          title: "Investor Pitch Session",
          type: "Networking",
        },
        {
          time: "4:30 PM",
          title: "Panel: Future of Rooftop Solar",
          type: "Conference",
        },
      ],
    },
    {
      day: "Day 3",
      date: "Dec 17, 2024",
      icon: <FaNetworkWired />,
      events: [
        { time: "10:00 AM", title: "B2B Matchmaking", type: "Business" },
        {
          time: "1:00 PM",
          title: "Government Policy Session",
          type: "Conference",
        },
        { time: "3:00 PM", title: "Startup Demo Day", type: "Presentation" },
        { time: "6:00 PM", title: "Industry Awards Night", type: "Awards" },
      ],
    },
    {
      day: "Day 4",
      date: "Dec 18, 2024",
      icon: <FaAward />,
      events: [
        { time: "10:00 AM", title: "Final Day Exhibition", type: "Exhibition" },
        { time: "2:00 PM", title: "Closing Ceremony", type: "Closing" },
        { time: "3:30 PM", title: "Valedictory Session", type: "Conference" },
        { time: "5:00 PM", title: "Networking & Farewell", type: "Networking" },
      ],
    },
  ];

  return (
    <section id="schedule" className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#005aa8] mb-4">
            Event Schedule
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Four days of innovation, networking, and business opportunities
          </p>
        </motion.div>

        <div className="space-y-8">
          {days.map((day, dayIndex) => (
            <motion.div
              key={dayIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: dayIndex * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <div className="bg-gradient-to-r from-[#005aa8] to-[#ed6605] p-6">
                <div className="flex items-center gap-4">
                  <div className="text-3xl text-white">{day.icon}</div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{day.day}</h3>
                    <p className="text-white/90">{day.date}</p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="space-y-4">
                  {day.events.map((event, eventIndex) => (
                    <div
                      key={eventIndex}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="bg-white px-4 py-2 rounded-lg">
                          <span className="font-bold text-[#005aa8]">
                            {event.time}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-800">
                            {event.title}
                          </h4>
                          <span className="text-sm text-gray-500">
                            {event.type}
                          </span>
                        </div>
                      </div>
                      <div className="hidden md:block">
                        <span className="bg-[#ed6605]/10 text-[#ed6605] px-3 py-1 rounded-full text-sm font-medium">
                          {event.type}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Schedule;
