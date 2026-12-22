import { useEffect, useState } from "react";

// useEffect
const CustomerList = ({ department }: { department: string }) => {
  //inline props defination for simple props
  const [customers, setCustomers] = useState<string[]>([]);

  useEffect(() => {
    console.log("Fetching customers in ", department);
    setCustomers(["customer1", "customer2"]);
  }, [department]);
  return <div>CustomerList</div>;
};

export default CustomerList;
