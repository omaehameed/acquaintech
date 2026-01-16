"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { User, Users, Briefcase, Code, DollarSign, Building2, Layers, Crown, Server, Shield, Flame } from "lucide-react"

interface TeamMember {
  name: string
  role: string
}

interface Team {
  name: string
  icon: React.ReactNode
  color: string
  bgColor: string
  leader: TeamMember
  members: TeamMember[]
}

const teams: Team[] = [
  {
    name: "Phoenix Team",
    icon: <Flame className="w-5 h-5" />,
    color: "from-orange-500 to-red-500",
    bgColor: "bg-gradient-to-br from-orange-500 to-red-500",
    leader: { name: "Mohamed Hamod", role: "Team Leader" },
    members: [
      { name: "Ali Bahjat", role: "Developer (Mobile App)" },
      { name: "Abd alrahman Bashmkh", role: "Developer" },
      { name: "Ihsan Fadil", role: "Support" },
      { name: "Omar Hameed", role: "Support" },
    ],
  },
  {
    name: "Consulting Team",
    icon: <Briefcase className="w-5 h-5" />,
    color: "from-purple-500 to-violet-600",
    bgColor: "bg-gradient-to-br from-purple-500 to-violet-600",
    leader: { name: "Dr.Omar Fahmi", role: "Head of Consulting" },
    members: [
      { name: "Mr.Omar Al-Nasery", role: "Financial Consultant" },
      { name: "Yousif Firas", role: "Financial & Operations Consultant" },
    ],
  },
  {
    name: "Stark Team",
    icon: <Shield className="w-5 h-5" />,
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-gradient-to-br from-blue-500 to-cyan-500",
    leader: { name: "Asmaa Naiim", role: "Team Leader" },
    members: [
      { name: "Ahmed Elbesy", role: "Developer (Mobile App)" },
      { name: "Abdullah Qasim", role: "Developer" },
      { name: "Omar Fadl", role: "Developer" },
      { name: "Mohamed Nafie", role: "Developer" },
      { name: "Sarhan Jamal", role: "Support" },
    ],
  },
  {
    name: "DAL Team",
    icon: <Layers className="w-5 h-5" />,
    color: "from-emerald-500 to-green-500",
    bgColor: "bg-gradient-to-br from-emerald-500 to-green-500",
    leader: { name: "Tawfiq Sukarieh", role: "Team Leader" },
    members: [
      { name: "Abd alrahman Alrawas", role: "Developer" },
      { name: "Omar Zaki", role: "Developer (Mobile App)" },
      { name: "Mohamed Khaled", role: "Developer" },
      { name: "Elsyed Turki", role: "Developer" },
      { name: "Abdel Moneim Mohamed", role: "Developer" },
    ],
  },
]

function PersonCard({
  name,
  role,
  className = "",
  delay = 0,
}: {
  name: string
  role: string
  className?: string
  delay?: number
}) {
  return (
    <Card
      className={`group transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-1 hover:shadow-lg border border-gray-200 bg-white ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      <CardContent className="p-3 text-center">
        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-2 group-hover:bg-red-50 transition-all duration-300">
          <User className="w-5 h-5 text-gray-500 group-hover:text-red-500 group-hover:scale-110 transition-all duration-300" />
        </div>
        <h4 className="font-bold text-sm text-gray-800 group-hover:text-red-600 transition-colors duration-300">
          {name}
        </h4>
        <p className="text-xs text-gray-500 mt-1">{role}</p>
      </CardContent>
    </Card>
  )
}

function ExecutiveCard({
  name,
  role,
  icon,
  bgColor,
  size = "normal",
}: {
  name: string
  role: string
  icon: React.ReactNode
  bgColor: string
  size?: "large" | "normal" | "small"
}) {
  const sizeClasses = {
    large: "min-w-[220px] py-6",
    normal: "min-w-[180px] py-4",
    small: "min-w-[150px] py-3",
  }

  const iconSizes = {
    large: "w-16 h-16",
    normal: "w-12 h-12",
    small: "w-10 h-10",
  }

  const textSizes = {
    large: "text-xl",
    normal: "text-base",
    small: "text-sm",
  }

  return (
    <Card
      className={`group transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-2 hover:shadow-2xl overflow-hidden border-0 ${bgColor}`}
    >
      <CardContent className={`p-4 text-center text-white ${sizeClasses[size]}`}>
        <div
          className={`${iconSizes[size]} rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 group-hover:bg-white/30 transition-all duration-300`}
        >
          {icon}
        </div>
        <h3 className={`font-bold ${textSizes[size]} text-white`}>{name}</h3>
        <p className={`${size === "large" ? "text-sm" : "text-xs"} text-white/90 mt-1`}>{role}</p>
      </CardContent>
    </Card>
  )
}

function TeamSection({ team, delay = 0 }: { team: Team; delay?: number }) {
  return (
    <div className="flex flex-col items-center" style={{ animationDelay: `${delay}ms` }}>
      {/* Connector from horizontal line */}
      <div className="w-0.5 h-6 bg-gray-300" />

      {/* Team Header */}
      <Card
        className={`group transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-2 hover:shadow-xl overflow-hidden mb-4 w-full max-w-[200px] border-0 ${team.bgColor}`}
      >
        <CardContent className="p-4 text-center text-white">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-2 group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
            {team.icon}
          </div>
          <h3 className="font-bold text-white">{team.name}</h3>
        </CardContent>
      </Card>

      {/* Connector */}
      <div className="w-0.5 h-4 bg-gray-300" />

      {/* Team Leader */}
      <Card className="group transition-all duration-300 ease-in-out hover:scale-105 hover:-translate-y-2 hover:shadow-xl border-2 border-red-200 mb-4 w-full max-w-[180px] bg-white">
        <CardContent className="p-3 text-center">
          <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-2 group-hover:bg-red-100 group-hover:scale-110 transition-all duration-300">
            <User className="w-5 h-5 text-red-500" />
          </div>
          <h4 className="font-bold text-sm text-gray-800 group-hover:text-red-600 transition-colors duration-300">
            {team.leader.name}
          </h4>
          <p className="text-xs text-red-500 mt-1">{team.leader.role}</p>
        </CardContent>
      </Card>

      {/* Connector */}
      <div className="w-0.5 h-4 bg-gray-300" />

      {/* Team Members */}
      <div className="grid grid-cols-2 gap-2 w-full max-w-[280px]">
        {team.members.map((member, idx) => (
          <PersonCard key={idx} name={member.name} role={member.role} delay={idx * 100} />
        ))}
      </div>
    </div>
  )
}

export function OrganizationalStructureSection() {
  return (
    <section id="org-structure" className="py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Building2 className="w-4 h-4" />
            <span>الهيكل التنظيمي</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Organization Chart of Acquaintech</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-red-500 to-red-700 mx-auto rounded-full" />
        </div>

        {/* CEO Level */}
        <div className="flex flex-col items-center mb-6">
          <ExecutiveCard
            name="Ghaith Abd"
            role="CEO"
            icon={<Crown className="w-8 h-8 text-white" />}
            bgColor="bg-gradient-to-br from-red-500 to-red-700"
            size="large"
          />
          {/* Connector Line Down */}
          <div className="w-0.5 h-10 bg-gradient-to-b from-red-500 to-gray-300 mt-2" />
        </div>

        {/* HR and Financial Officers - directly under CEO */}
        <div className="flex justify-center mb-4">
          <div className="w-[50%] max-w-[400px] h-0.5 bg-gray-300 relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-pink-500 rounded-full" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-red-500 rounded-full" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-emerald-500 rounded-full" />
          </div>
        </div>

        <div className="flex justify-center gap-8 md:gap-16 mb-8">
          {/* HR Officer - Mariam */}
          <div className="flex flex-col items-center">
            <div className="w-0.5 h-6 bg-gray-300" />
            <ExecutiveCard
              name="Mariam"
              role="HR Officer"
              icon={<Users className="w-6 h-6 text-white" />}
              bgColor="bg-gradient-to-br from-pink-500 to-rose-600"
              size="small"
            />
          </div>

          {/* Connector to CTO */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-0.5 h-60 bg-gradient-to-b from-gray-300 to-red-500" />
        </div>

          {/* Financial Officer - Mokhtar */}
          <div className="flex flex-col items-center">
            <div className="w-0.5 h-6 bg-gray-300" />
            <ExecutiveCard
              name="Mokhtar"
              role="Financial Officer"
              icon={<DollarSign className="w-6 h-6 text-white" />}
              bgColor="bg-gradient-to-br from-emerald-500 to-green-600"
              size="small"
            />
          </div>
        </div>

        

        {/* CTO Level */}
        <div className="flex justify-center mb-4">
          <div className="w-[50%] max-w-[400px] h-0.5 bg-gray-300 relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-pink-500 rounded-full" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-red-500 rounded-full" />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-emerald-500 rounded-full" />
          </div>
        </div>
        
        <div className=" flex items-center justify-start mr-38 gap-10 w-full ">
          <div className="flex flex-col items-center">
            
            <ExecutiveCard
              name="Mohamed Wad Al-Nour"
              role="System Admin"
              icon={<Server className="w-6 h-6 text-white" />}
              bgColor="bg-gradient-to-br from-slate-600 to-gray-700"
              size="small"
            />
          </div>

          <div className="flex flex-col items-center mb-6">
            <div className="w-30 h-0.5 bg-gradient-to-b from-gray-300 to-red-500" />
          </div>

          <div className="flex flex-col items-center ">
            <div className="w-0.5 h-6 bg-gray-300" />
            <ExecutiveCard
              name="Mohamed Nafie"
              role="CTO"
              icon={<Code className="w-6 h-6 text-white" />}
              bgColor="bg-gradient-to-br from-red-600 to-red-800"
              size="small"
          />
          </div>
        </div>
        

       

        {/* System Admin on the left, Teams line connector in center */}
        <div className="flex justify-center gap-8 md:gap-32 mb-8">
          {/* System Admin - connected to CTO only, no branches */}
          
        </div>

        {/* Connector to Teams */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-0.5 h-8 bg-gradient-to-b from-gray-300 to-gray-400" />
        </div>

        {/* Teams Horizontal Line */}
        <div className="flex justify-center mb-6">
          <div className="w-[90%] max-w-[1000px] h-0.5 bg-gray-300 relative">
            <div className="absolute left-[12.5%] top-1/2 -translate-y-1/2 w-3 h-3 bg-orange-500 rounded-full animate-pulse" />
            <div
              className="absolute left-[37.5%] top-1/2 -translate-y-1/2 w-3 h-3 bg-purple-500 rounded-full animate-pulse"
              style={{ animationDelay: "150ms" }}
            />
            <div
              className="absolute left-[62.5%] top-1/2 -translate-y-1/2 w-3 h-3 bg-blue-500 rounded-full animate-pulse"
              style={{ animationDelay: "300ms" }}
            />
            <div
              className="absolute left-[87.5%] top-1/2 -translate-y-1/2 w-3 h-3 bg-emerald-500 rounded-full animate-pulse"
              style={{ animationDelay: "450ms" }}
            />
          </div>
        </div>

        {/* Teams Grid - All 4 teams report to CTO */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {teams.map((team, idx) => (
            <TeamSection key={idx} team={team} delay={idx * 150} />
          ))}
        </div>
      </div>
    </section>
  )
}
