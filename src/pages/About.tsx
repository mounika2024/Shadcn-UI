import React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, Briefcase, HeartHandshake, BarChart3 } from "lucide-react"
import { motion } from "framer-motion"

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16 px-6">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl mx-auto text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-indigo-700 dark:text-indigo-300 mb-4">
          About <span className="text-gray-900 dark:text-white">HR Agent</span>
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
          HR Agent is your trusted partner in managing employees, simplifying
          HR operations, and enhancing workplace efficiency through smart and
          intuitive digital solutions.
        </p>
      </motion.div>

      {/* Mission Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-20"
      >
        <div className="space-y-6">
          <h2 className="text-3xl font-semibold text-indigo-700 dark:text-indigo-300">
            Our Mission
          </h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            At HR Agent, we aim to empower HR professionals and organizations to
            manage their most valuable asset — people — with clarity, empathy,
            and technology. We combine analytics, automation, and user-centered
            design to transform HR management into a seamless experience.
          </p>
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg shadow-md">
            Learn More
          </Button>
        </div>
        <div className="flex justify-center">
          <img
            src="https://img.freepik.com/free-vector/human-resources-concept-illustration_114360-733.jpg"
            alt="HR Agent Mission"
            className="rounded-2xl shadow-lg w-full max-w-md"
          />
        </div>
      </motion.div>

      {/* Core Values Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="max-w-6xl mx-auto mb-20"
      >
        <h2 className="text-3xl font-semibold text-center text-indigo-700 dark:text-indigo-300 mb-10">
          Our Core Values
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-md">
            <CardContent className="flex flex-col items-center text-center p-6">
              <Users className="w-10 h-10 text-indigo-600 mb-3" />
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Collaboration
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                We believe in teamwork and open communication to drive success.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-md">
            <CardContent className="flex flex-col items-center text-center p-6">
              <Briefcase className="w-10 h-10 text-indigo-600 mb-3" />
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Professionalism
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Integrity, quality, and responsibility define our work ethic.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-md">
            <CardContent className="flex flex-col items-center text-center p-6">
              <HeartHandshake className="w-10 h-10 text-indigo-600 mb-3" />
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Empathy
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                We understand people and build systems that work for them.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-md">
            <CardContent className="flex flex-col items-center text-center p-6">
              <BarChart3 className="w-10 h-10 text-indigo-600 mb-3" />
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Growth
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                We help companies and employees reach their full potential.
              </p>
            </CardContent>
          </Card>
        </div>
      </motion.div>

      {/* Team Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="max-w-6xl mx-auto mb-20"
      >
        <h2 className="text-3xl font-semibold text-center text-indigo-700 dark:text-indigo-300 mb-10">
          Meet Our Team
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            {
              name: "Sophia Turner",
              role: "HR Director",
              img: "https://img.freepik.com/free-photo/confident-businesswoman-standing-office_1098-20066.jpg",
            },
            {
              name: "David Miller",
              role: "Lead Developer",
              img: "https://img.freepik.com/free-photo/smiling-businessman-standing-with-arms-crossed-office_23-2147894042.jpg",
            },
            {
              name: "Olivia Johnson",
              role: "HR Analyst",
              img: "https://img.freepik.com/free-photo/successful-businesswoman-posing-office_23-2147824416.jpg",
            },
          ].map((member, index) => (
            <Card
              key={index}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <CardContent className="p-6 text-center flex flex-col items-center">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-indigo-100 dark:border-indigo-500"
                />
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">
                  {member.name}
                </h3>
                <p className="text-indigo-600 dark:text-indigo-400 text-sm">
                  {member.role}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="text-center mt-16"
      >
        <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
          Ready to Simplify Your HR Management?
        </h3>
        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 text-lg rounded-lg shadow-md">
          Get Started with HR Agent
        </Button>
      </motion.div>
    </div>
  )
}
