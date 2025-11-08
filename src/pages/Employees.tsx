import React, { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Briefcase, Building2, Mail } from "lucide-react"

export default function Employees() {
  const [search, setSearch] = useState("")

  const employees = [
    {
      id: 1,
      name: "Sophia Turner",
      role: "HR Manager",
      department: "Human Resources",
      email: "sophia.turner@hragent.com",
      img: "https://img.freepik.com/free-photo/confident-businesswoman-standing-office_1098-20066.jpg",
    },
    {
      id: 2,
      name: "David Miller",
      role: "Recruitment Lead",
      department: "Talent Acquisition",
      email: "david.miller@hragent.com",
      img: "https://img.freepik.com/free-photo/smiling-businessman-standing-with-arms-crossed-office_23-2147894042.jpg",
    },
    {
      id: 3,
      name: "Olivia Johnson",
      role: "HR Analyst",
      department: "Employee Relations",
      email: "olivia.johnson@hragent.com",
      img: "https://img.freepik.com/free-photo/successful-businesswoman-posing-office_23-2147824416.jpg",
    },
    {
      id: 4,
      name: "Ethan Brown",
      role: "Payroll Specialist",
      department: "Finance",
      email: "ethan.brown@hragent.com",
      img: "https://img.freepik.com/free-photo/portrait-young-businessman_23-2148831098.jpg",
    },
  ]

  const filtered = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16 px-6">
      {/* 🏷️ Page Header */}
      <div className="max-w-5xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-bold text-indigo-700 dark:text-indigo-300 mb-3">
          Meet Our Team
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Discover the amazing professionals behind HR Agent who make our mission possible.
        </p>
      </div>

      {/* 🔍 Search Bar */}
      <div className="max-w-md mx-auto mb-10 flex items-center gap-2">
        <Input
          type="text"
          placeholder="Search employees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 shadow-sm"
        />
        <Button className="bg-indigo-600 hover:bg-indigo-700 text-white">
          <Search className="w-4 h-4 mr-1" /> Search
        </Button>
      </div>

      {/* 👥 Employee Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {filtered.map((emp) => (
          <Card
            key={emp.id}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <CardHeader className="flex flex-col items-center text-center">
              <Avatar className="w-24 h-24 mb-4">
                <AvatarImage src={emp.img} alt={emp.name} />
                <AvatarFallback>{emp.name[0]}</AvatarFallback>
              </Avatar>
              <CardTitle className="text-xl font-semibold text-gray-900 dark:text-white">
                {emp.name}
              </CardTitle>
              <p className="text-indigo-600 dark:text-indigo-400 font-medium">
                {emp.role}
              </p>
            </CardHeader>

            <CardContent className="text-center space-y-3">
              <div className="flex justify-center items-center gap-2 text-gray-600 dark:text-gray-400">
                <Building2 className="w-4 h-4" /> {emp.department}
              </div>
              <div className="flex justify-center items-center gap-2 text-gray-600 dark:text-gray-400">
                <Mail className="w-4 h-4" /> {emp.email}
              </div>

              <div className="mt-4 flex justify-center">
                <Badge className="bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300 px-3 py-1 rounded-full">
                  <Briefcase className="w-4 h-4 mr-1" /> Active Employee
                </Badge>
              </div>

              <Button className="w-full mt-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg">
                View Profile
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 🧠 Empty State */}
      {filtered.length === 0 && (
        <div className="text-center mt-16 text-gray-600 dark:text-gray-400">
          <p>No employees found matching “{search}”.</p>
        </div>
      )}
    </div>
  )
}
