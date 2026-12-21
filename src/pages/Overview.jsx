import React from "react";
import Header from "../components/Header";
import { motion } from "framer-motion";
import StatsCard from "../components/StatsCard";
import { BarChart2, ShoppingBag, User, Zap } from "lucide-react";
import SaleOverviewChart from "../components/SaleOverviewChart";
import CategoryDistributionChart from "../components/CategoryDistributionChart";
import SalesChannelChart from "../components/SalesChannelChart";

const Overview = () => {
  return (
    <div className="flex-1 overflow-auto relative z-10">
      <Header title="Overview" />

      <main className="max-w-7xl max-auto py-6 px-4 lg:px-8">
        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <StatsCard name="New Users" icon={Zap} value="2350" color="purple" />
          <StatsCard
            name="Total Products"
            icon={User}
            value="1200"
            color="blue"
          />
          <StatsCard
            name="Total Products"
            icon={ShoppingBag}
            value="2323050"
            color="red"
          />
          <StatsCard
            name="Conversion-rate"
            icon={BarChart2}
            value="19%"
            color="green"
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <SaleOverviewChart />
          <CategoryDistributionChart />
          <SalesChannelChart />
        </div>
      </main>
    </div>
  );
};

export default Overview;
