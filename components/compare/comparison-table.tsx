import React from "react";
import UserCard from "../user-card";
import { User } from "@/src/types/types";
interface TableProps {
  user: User;
}
const ComparisonTable = ({ user }: TableProps) => {
  return (
    <div>
      <table>
        <thead>th</thead>
      </table>
    </div>
  );
};

export default ComparisonTable;
