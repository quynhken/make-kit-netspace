function Container() {
  return (
    <div className="h-[66.665px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden className="absolute border-[rgba(29,73,166,0.08)] border-b-[0.684px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full" />
      </div>
    </div>
  );
}

function Navigation() {
  return (
    <div className="flex-[1013.795_0_0] min-h-px relative w-full" data-name="Navigation">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full" />
    </div>
  );
}

function Sidebar() {
  return (
    <div className="bg-[#f7faff] h-[1080.458px] relative shrink-0 w-[256px]" data-name="Sidebar">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container />
        <Navigation />
      </div>
    </div>
  );
}

function PlaceholderForTopbar() {
  return <div className="h-[139px] relative shrink-0 w-full" data-name="Placeholder for Topbar" />;
}

function Dashboard() {
  return <div className="h-[563.664px] relative shrink-0 w-[1630.839px]" data-name="Dashboard" />;
}

function Container3() {
  return (
    <div className="h-[60.681px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden className="absolute border-[rgba(29,73,166,0.05)] border-b-[0.684px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full" />
      </div>
    </div>
  );
}

function Topbar() {
  return (
    <div className="absolute bg-white left-[0.68px] rounded-tl-[20px] rounded-tr-[20px] top-[0.68px] w-[1630.848px]" data-name="Topbar">
      <div aria-hidden className="absolute border-[rgba(29,73,166,0.1)] border-b-[0.684px] border-solid inset-0 pointer-events-none rounded-tl-[20px] rounded-tr-[20px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[0.684px] relative size-full">
        <Container3 />
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-white flex-[1632.216_0_0] h-[1048.467px] min-w-px relative rounded-[20px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip p-[0.684px] relative rounded-[inherit] size-full">
        <PlaceholderForTopbar />
        <Dashboard />
        <Topbar />
      </div>
      <div aria-hidden className="absolute border-[0.684px] border-[rgba(29,73,166,0.1)] border-solid inset-0 pointer-events-none rounded-[20px]" />
    </div>
  );
}

function Container1() {
  return (
    <div className="flex-[1664.206_0_0] h-full min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start p-[16px] relative size-full">
        <Container2 />
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="bg-[#f7faff] h-[1080.458px] relative shrink-0 w-[1920.206px]" data-name="App">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start overflow-clip relative rounded-[inherit] size-full">
        <Sidebar />
        <Container1 />
      </div>
    </div>
  );
}

export default function AdminDashboardTemplate() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full" data-name="Admin Dashboard - Template">
      <App />
    </div>
  );
}