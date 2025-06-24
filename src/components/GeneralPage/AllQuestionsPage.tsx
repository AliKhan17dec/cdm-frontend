"use client"

import { useState } from "react"
import Image from "next/image"
import { Search } from "lucide-react"
import { IoSettingsOutline } from "react-icons/io5"

const questions = [
  {
    avatar: "/GeneralQuestions/Ellipse 10.svg",
    username: "Driver started in 1995, Toyota Avalon LX, Sedan Maintenance & Repair question 10 hrs ago",
    title: "Refurbished Car Batteries And Walmart Budget Batteries",
    content:
      "Long story short have a die hard battery about 5 or 6 years old. And my car sits idle fairly often about 5 days of sitting it was dead. Question is are refurbished batteries any...",
    badgeColor: "purple",
  },
  {
    avatar: "/GeneralQuestions/Ellipse 10.svg",
    username: "First-time Buyer, 2016 Honda Accord, Shopping & Pricing question 1 day ago",
    title: "Is it better to finance a used car or buy outright?",
    content:
      "Looking to buy my first car and wondering if it’s smarter to take a small loan to build credit, or pay cash. Any insights?",
    badgeColor: "purple",
  },
  {
    avatar: "/GeneralQuestions/Ellipse 10.svg",
    username: "Driver started in 1995, Toyota Avalon LX, Sedan Maintenance & Repair question 10 hrs ago",
    title: "Refurbished Car Batteries And Walmart Budget Batteries",
    content:
      "Long story short have a die hard battery about 5 or 6 years old. And my car sits idle fairly often about 5 days of sitting it was dead. Question is are refurbished batteries any...",
    badgeColor: "purple",
  },
  {
    avatar: "/GeneralQuestions/Ellipse 10.svg",
    username: "First-time Buyer, 2016 Honda Accord, Shopping & Pricing question 1 day ago",
    title: "Is it better to finance a used car or buy outright?",
    content:
      "Looking to buy my first car and wondering if it’s smarter to take a small loan to build credit, or pay cash. Any insights?",
    badgeColor: "purple",
  },
  {
    avatar: "/GeneralQuestions/Ellipse 10.svg",
    username: "Driver started in 1995, Toyota Avalon LX, Sedan Maintenance & Repair question 10 hrs ago",
    title: "Refurbished Car Batteries And Walmart Budget Batteries",
    content:
      "Long story short have a die hard battery about 5 or 6 years old. And my car sits idle fairly often about 5 days of sitting it was dead. Question is are refurbished batteries any...",
    badgeColor: "purple",
  },
  {
    avatar: "/GeneralQuestions/Ellipse 10.svg",
    username: "First-time Buyer, 2016 Honda Accord, Shopping & Pricing question 1 day ago",
    title: "Is it better to finance a used car or buy outright?",
    content:
      "Looking to buy my first car and wondering if it’s smarter to take a small loan to build credit, or pay cash. Any insights?",
    badgeColor: "purple",
  },
  {
    avatar: "/GeneralQuestions/Ellipse 10.svg",
    username: "Driver started in 1995, Toyota Avalon LX, Sedan Maintenance & Repair question 10 hrs ago",
    title: "Refurbished Car Batteries And Walmart Budget Batteries",
    content:
      "Long story short have a die hard battery about 5 or 6 years old. And my car sits idle fairly often about 5 days of sitting it was dead. Question is are refurbished batteries any...",
    badgeColor: "purple",
  },
  {
    avatar: "/GeneralQuestions/Ellipse 10.svg",
    username: "First-time Buyer, 2016 Honda Accord, Shopping & Pricing question 1 day ago",
    title: "Is it better to finance a used car or buy outright?",
    content:
      "Looking to buy my first car and wondering if it’s smarter to take a small loan to build credit, or pay cash. Any insights?",
    badgeColor: "purple",
  },
]

const experts = [
  {
    rank: "1",
    avatar: "/GeneralQuestions/Ellipse 10.svg",
    name: "Derek Arnold",
    reputation: "311,515",
  },
  {
    rank: "2",
    avatar: "/GeneralQuestions/Ellipse 10.svg",
    name: "RiverFall",
    reputation: "235,365",
  },
  {
    rank: "3",
    avatar: "/GeneralQuestions/Ellipse 10.svg",
    name: "devlynnn",
    reputation: "201,642",
  },
  {
    rank: "4",
    avatar: "/GeneralQuestions/Ellipse 10.svg",
    name: "RiverFall",
    reputation: "235,365",
  },
  {
    rank: "5",
    avatar: "/GeneralQuestions/Ellipse 10.svg",
    name: "devlynnn",
    reputation: "201,642",
  },
]

// ------ TypeScript interfaces for cards ------
interface QuestionCardProps {
  avatar: string
  username: string
  title: string
  content: string
  badgeColor?: string
}

interface ExpertCardProps {
  rank: string | number
  avatar: string
  name: string
  reputation: string | number
}

export default function CarForum() {
  const [activeTab, setActiveTab] = useState("newest")

  return (
    <div className="container mx-auto p-4 max-w-6xl mt-40">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="md:col-span-2">
          {/* Tabs */}
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-bold text-black">All Car Questions</h1>
            <div className="flex gap-2 text-xs">
              {["newest", "active", "unanswered"].map((tab) => (
                <button
                  key={tab}
                  className={`px-4 py-1 rounded-full transition ${
                    activeTab === tab
                      ? "bg-[#7800B0] text-white"
                      : "bg-purple-100 text-[#7800B0]"
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab === "newest"
                    ? "Newest"
                    : tab === "active"
                    ? "Recently Active"
                    : "Unanswered"}
                </button>
              ))}
            </div>
          </div>

          {/* Ask Question */}
          <div className="mb-6">
            <p className="text-sm mb-2 text-black">Ask your question</p>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="What's your question"
                className="w-full px-4 py-2 bg-gray-100 rounded-full text-sm text-black"
              />
              <button className="bg-[#7800B0] hover:bg-purple-700 text-white rounded-full text-xs px-4">
                Update draft
              </button>
            </div>
          </div>

          {/* Questions List */}
          <div className="space-y-4">
            {questions.map((q, index) => (
              <QuestionCard key={index} {...q} />
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div className="md:col-span-1">
          {/* Favorite Topics */}
          <h2 className="font-bold mb-2 text-black">Favorite Topics</h2>
          <div className="bg-[#EFE3F5] p-4 rounded-lg mb-6">
            <p className="text-xs mb-4 text-black">Track new questions that interest you</p>
            <button className="bg-[#7800B0] hover:bg-purple-700 text-white rounded-full text-xs w-full mb-2 py-2">
              Choose Favorite Topic
            </button>
            <div className="text-center text-xs">
              <p>OR</p>
              <button className="text-[#7800B0] font-semibold">Sign In</button>
            </div>
          </div>

          {/* Search Questions */}
          <div className="mb-6">
            <h2 className="font-bold mb-2 text-black">Search Questions</h2>
            <div className="flex">
              <input
                type="text"
                placeholder="Search Question"
                className="flex-1 px-4 py-2 text-black bg-gray-100 rounded-l-lg text-sm"
              />
              <button className="bg-[#7800B0] hover:bg-purple-700 text-white rounded-r-lg px-3">
                <Search className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Choose Topics */}
          <div className="mb-6">
            <h2 className="font-bold mb-2 text-black">Choose Favorite Topic</h2>
            <ul className="space-y-2 text-sm text-[#7800B0] underline">
              <li>Shopping & Pricing</li>
              <li>Maintenance & Repair</li>
              <li>Car Customization</li>
              <li>General</li>
              <li>Car Selling & Trading In</li>
            </ul>
          </div>

          {/* Experts Section */}
          <div>
            <h2 className="font-bold mb-4 text-black">CarGurus Experts</h2>
            <div className="space-y-3 text-black">
              {experts.map((expert) => (
                <ExpertCard key={expert.rank} {...expert} />
              ))}
            </div>
            <button className="text-white w-1/3 mt-2 text-sm py-2 bg-[#7800B0] rounded-4xl">View All</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function QuestionCard({ avatar, username, title, content }: QuestionCardProps) {
  return (
    <div className="relative bg-[#EFE3F5] rounded-lg p-4 pt-12 pb-4 pl-6 pr-4">
      {/* Avatar */}
      <div className="absolute -top-6 -left-6">
        <Image
          src={avatar}
          alt="User avatar"
          width={58}
          height={58}
          className="rounded-full shadow-md"
        />
      </div>

      {/* Question Content */}
      <div className="flex flex-col gap-2">
        <p className="text-xs text-[#626262]">{username}</p>
        <h3 className="font-bold text-black">{title}</h3>
        <p className="text-sm text-gray-700">{content}</p>
        <div className="flex gap-3 text-xs text-gray-600 mt-2">
          <button className="hover:underline">👍</button>
          <button className="hover:underline">👁</button>
          <button className="hover:underline">💬</button>
        </div>
      </div>

      {/* Badge Icon */}
      <div className="absolute top-4 right-4 bg-[#7800B0] text-white p-1 rounded-md">
        <IoSettingsOutline className="w-5 h-5" />
      </div>
    </div>
  )
}

function ExpertCard({ rank, avatar, name, reputation }: ExpertCardProps) {
  return (
    <div className="flex items-center gap-2 bg-[#EFE3F5] rounded-xl px-1">
      <div className="w-6 text-center font-bold text-sm">#{rank}</div>
      <Image src={avatar} alt={`${name} avatar`} width={58} height={58} className="rounded-full" />
      <div className="w-full flex justify-between items-center">
        <p className="text-sm font-semibold">{name}</p>
        <p className="text-xs text-gray-500 text-right">
          Reputation: <span className="text-[#7800B0] font-bold">{reputation}</span>
        </p>
      </div>
    </div>
  )
}