import { TrendingUpIcon, UsersIcon, ShoppingCartIcon, DollarSignIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

const stats = [
  {
    title: "Total Revenue",
    value: "$48,295",
    change: "+12.5%",
    icon: DollarSignIcon,
    up: true,
  },
  {
    title: "Active Users",
    value: "3,842",
    change: "+8.2%",
    icon: UsersIcon,
    up: true,
  },
  {
    title: "New Orders",
    value: "1,294",
    change: "+3.1%",
    icon: ShoppingCartIcon,
    up: true,
  },
  {
    title: "Growth Rate",
    value: "24.6%",
    change: "-1.4%",
    icon: TrendingUpIcon,
    up: false,
  },
];

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-muted-foreground text-sm">{stat.title}</CardTitle>
              <div className="bg-muted flex size-8 items-center justify-center rounded-md">
                <Icon className="text-muted-foreground size-4" />
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-2xl">{stat.value}</p>
              <div className="mt-1">
                <Badge variant={stat.up ? "default" : "destructive"} className="text-xs">
                  {stat.change}
                </Badge>
                <span className="text-muted-foreground ml-2 text-xs">vs last month</span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
