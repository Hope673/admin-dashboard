import React from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import { AlertTriangle, DollarSign, Package, TrendingDown } from "lucide-react";
import StatsCard from "../components/StatsCard";
import ProductsTable from "../components/ProductsTable";
import CategoryDistributionChart from "../components/CategoryDistributionChart";
import SalesTrendingChart from "../components/SalesTrendingChart";

const Product = () => {
  return (
    <div className="flex-1 overflow-auto relative z-10">
      <Header title="Products" />

      <main className="max-w-7xl max-auto py-6 px-4 lg:px-8">
        <motion.div
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <StatsCard
            name="Total Products"
            icon={Package}
            value={2350}
            color="purple"
          />
          <StatsCard
            name="Top sellings"
            icon={TrendingDown}
            value={2000}
            color="blue"
          />
          <StatsCard
            name="Top sellings"
            icon={AlertTriangle}
            value={2323050}
            color="red"
          />
          <StatsCard
            name="Conversion-rate"
            icon={DollarSign}
            value={"$50000"}
            color="green"
          />
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ProductsTable />
          <SalesTrendingChart />
          <CategoryDistributionChart />
        </div>
      </main>
    </div>
  );
};

export default Product;
