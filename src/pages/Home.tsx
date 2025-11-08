import React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Briefcase, TrendingUp, ShieldCheck } from "lucide-react"
import { motion } from "framer-motion"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* 🏠 Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 py-20 gap-10">
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl text-center md:text-left"
        >
          <Badge className="bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300 mb-4">
            Empowering People Management
          </Badge>
          <h1 className="text-5xl font-bold text-indigo-700 dark:text-indigo-300 mb-6 leading-tight">
            Smart HR Solutions for a Smarter Workforce
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
            Streamline your employee management, payroll, and performance tracking 
            with HR Agent — an all-in-one HR management platform built for the modern workplace.
          </p>

          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg shadow-md text-lg">
              Get Started
            </Button>
            <Button variant="outline" className="px-8 py-3 text-indigo-700 dark:text-indigo-300 border-indigo-400 dark:border-indigo-700">
              Learn More
            </Button>
          </div>
        </motion.div>

        {/* Right Side (Hero Image) */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="https://www.freepik.com/free-photo/front-view-business-people-talking_7031007.htm#fromView=keyword&page=59&position=2&uuid=7afbae8e-f6a7-44d9-a578-48af4cb8ac32&query=Agents"
            alt="HR Management Illustration"
            className="rounded-2xl shadow-lg w-full max-w-lg"
          />
        </motion.div>
      </section>

      {/* 💼 Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-semibold text-center text-indigo-700 dark:text-indigo-300 mb-12"
        >
          What Makes HR Agent Different
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {[
            {
              icon: Users,
              title: "Employee Management",
              desc: "Easily manage employee records, attendance, and departments in one place.",
            },
            {
              icon: Briefcase,
              title: "Recruitment Tracking",
              desc: "Track applicants and streamline your hiring process effortlessly.",
            },
            {
              icon: TrendingUp,
              title: "Performance Insights",
              desc: "Get data-driven insights into employee performance and growth trends.",
            },
            {
              icon: ShieldCheck,
              title: "Secure & Reliable",
              desc: "Built with enterprise-level security to keep your HR data safe.",
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-md hover:shadow-lg transition duration-300">
                <CardContent className="flex flex-col items-center text-center p-6">
                  <feature.icon className="w-10 h-10 text-indigo-600 dark:text-indigo-400 mb-3" />
                  <h3 className="font-semibold text-gray-900 dark:text-white text-lg mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {feature.desc}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 📈 Stats Section */}
      <section className="bg-indigo-600 dark:bg-indigo-700 py-16">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-10 text-center text-white">
          <div>
            <h3 className="text-4xl font-bold mb-2">500+</h3>
            <p className="text-indigo-200">Companies Managed</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold mb-2">10K+</h3>
            <p className="text-indigo-200">Employees Onboarded</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold mb-2">99.9%</h3>
            <p className="text-indigo-200">System Uptime</p>
          </div>
        </div>
      </section>

      {/* 🙌 Call to Action */}
      <section className="max-w-4xl mx-auto text-center py-20 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl font-semibold text-indigo-700 dark:text-indigo-300 mb-6"
        >
          Ready to Transform Your HR Experience?
        </motion.h2>
        <p className="text-gray-600 dark:text-gray-400 text-lg mb-10">
          Simplify your HR workflows, improve employee engagement, and focus on what truly matters — your people.
        </p>
        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-3 text-lg rounded-lg shadow-md">
          Get Started Today
        </Button>
      </section>
    </div>
  )
}
