import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts"

const data = [
  { day: "Mon", delay: 20 },
  { day: "Tue", delay: 35 },
  { day: "Wed", delay: 15 },
  { day: "Thu", delay: 40 },
  { day: "Fri", delay: 25 },
  { day: "Sat", delay: 10 },
]

const AnalyticsChart = () => {
  return (
    <div className="bg-blue-950 p-8 rounded-3xl">

      <h1 className="text-3xl font-bold mb-8">
        Weekly Delay Analytics
      </h1>

      <ResponsiveContainer width="100%" height={300}>

        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="day" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="delay"
            stroke="#06B6D4"
            strokeWidth={4}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  )
}

export default AnalyticsChart
