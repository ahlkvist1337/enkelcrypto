import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { usePriceHistory } from "@/hooks/usePriceHistory";
import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const TIME_PERIODS = [
  { label: "24h", value: "1" },
  { label: "7d", value: "7" },
  { label: "30d", value: "30" },
];

export const PriceChart = () => {
  const [selectedCoin, setSelectedCoin] = useState<"bitcoin" | "ethereum">("bitcoin");
  const [selectedPeriod, setSelectedPeriod] = useState("7");
  
  const { data: priceData, isLoading } = usePriceHistory(selectedCoin, selectedPeriod);

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('sv-SE', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatDate = (dateStr: string) => {
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}`;
  };

  return (
    <div>
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <h3 className="text-[15px] font-semibold text-foreground">Kursutveckling i dollar</h3>
          <div className="flex gap-4">
            {TIME_PERIODS.map((period) => (
              <button
                key={period.value}
                type="button"
                aria-pressed={selectedPeriod === period.value}
                className={`num min-h-8 px-1 text-sm ${selectedPeriod === period.value ? "text-foreground underline underline-offset-4" : "text-muted-foreground hover:text-foreground"}`}
                onClick={() => setSelectedPeriod(period.value)}
              >
                {period.label}
              </button>
            ))}
          </div>
        </div>

        <Tabs value={selectedCoin} onValueChange={(value) => setSelectedCoin(value as "bitcoin" | "ethereum")}>
          <TabsList className="h-auto justify-start gap-5 rounded-none border-b border-border bg-transparent p-0">
            <TabsTrigger value="bitcoin" className="rounded-none bg-transparent px-0 pb-2 shadow-none data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-[inset_0_-2px_0_hsl(var(--foreground))]">Bitcoin (BTC)</TabsTrigger>
            <TabsTrigger value="ethereum" className="rounded-none bg-transparent px-0 pb-2 shadow-none data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-[inset_0_-2px_0_hsl(var(--foreground))]">Ethereum (ETH)</TabsTrigger>
          </TabsList>

          <TabsContent value="bitcoin" className="mt-6">
            {isLoading ? (
              <Skeleton className="h-[300px] w-full" />
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={priceData}>
                  <defs>
                    <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.12}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="date" 
                    tickFormatter={formatDate}
                    stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false}
                  />
                  <YAxis 
                    width={84}
                    tickFormatter={formatPrice}
                    stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false}
                  />
                  <Tooltip 
                    formatter={(value: number) => formatPrice(value)}
                    labelFormatter={(label) => `Datum: ${label}`}
                    contentStyle={{
                      backgroundColor: "hsl(var(--background))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "4px",
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="price" 
                    stroke="hsl(var(--primary))" 
                    fillOpacity={1}
                    fill="url(#colorPrice)"
                    strokeWidth={1.5}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </TabsContent>

          <TabsContent value="ethereum" className="mt-6">
            {isLoading ? (
              <Skeleton className="h-[300px] w-full" />
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={priceData}>
                  <defs>
                    <linearGradient id="colorPriceEth" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.12}/>
                      <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="date" 
                    tickFormatter={formatDate}
                    stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false}
                  />
                  <YAxis 
                    width={84}
                    tickFormatter={formatPrice}
                    stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false}
                  />
                  <Tooltip 
                    formatter={(value: number) => formatPrice(value)}
                    labelFormatter={(label) => `Datum: ${label}`}
                    contentStyle={{
                      backgroundColor: "hsl(var(--background))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "4px",
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="price" 
                    stroke="hsl(var(--chart-2))" 
                    fillOpacity={1}
                    fill="url(#colorPriceEth)"
                    strokeWidth={1.5}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};
