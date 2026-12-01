"use client";

import { useState } from "react";

import { Button } from "@/registry/habi/ui/button";
import {
  FeeSummary,
  FeeSummaryItem,
  PaymentMethodPicker,
  PaymentOption,
} from "@/registry/habi/ui/payment-method-picker";
import {
  BankBoldIcon,
  Banknote2BoldIcon,
  Smartphone2BoldIcon,
} from "@/registry/habi/ui/icons";

const clearanceFee = 130;

const channels = [
  {
    value: "gcash",
    name: "GCash",
    description: "Pay in the app. Confirmed right away.",
    fee: 15,
    icon: <Smartphone2BoldIcon />,
  },
  {
    value: "maya",
    name: "Maya",
    description: "Pay in the app. Confirmed right away.",
    fee: 15,
    icon: <Smartphone2BoldIcon />,
  },
  {
    value: "online-banking",
    name: "Online banking",
    description: "Pay from your bank’s app or website.",
    fee: 25,
    icon: <BankBoldIcon />,
  },
  {
    value: "over-the-counter",
    name: "Over the counter",
    description: "Pay at a partner outlet within 24 hours.",
    fee: 30,
    icon: <Banknote2BoldIcon />,
  },
];

const peso = (amount: number) => `₱${amount.toFixed(2)}`;

export default function PaymentMethodPickerDemo() {
  const [method, setMethod] = useState("gcash");
  const channel = channels.find((item) => item.value === method)!;
  const total = peso(clearanceFee + channel.fee);

  return (
    <form
      className="flex w-full max-w-95 flex-col gap-3"
      onSubmit={(event) => event.preventDefault()}
    >
      <PaymentMethodPicker
        title="How do you want to pay?"
        description="Each channel sets its own convenience fee."
        name="method"
        value={method}
        onValueChange={(value) => setMethod(value as string)}
      >
        {channels.map((item) => (
          <PaymentOption
            key={item.value}
            value={item.value}
            name={item.name}
            description={item.description}
            fee={`+ ${peso(item.fee)}`}
            icon={item.icon}
          />
        ))}
      </PaymentMethodPicker>
      <FeeSummary total={total}>
        <FeeSummaryItem label="NBI clearance fee">
          {peso(clearanceFee)}
        </FeeSummaryItem>
        <FeeSummaryItem label={`Convenience fee (${channel.name})`}>
          {peso(channel.fee)}
        </FeeSummaryItem>
      </FeeSummary>
      <Button type="submit" className="w-full">
        Pay {total}
      </Button>
    </form>
  );
}
