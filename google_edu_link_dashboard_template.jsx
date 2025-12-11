import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

function Login({ onLogin }) {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-200">
      <Card className="w-96">
        <CardContent className="p-6 space-y-4">
          <h2 className="text-xl font-bold text-center">Login</h2>
          <Input placeholder="Username" />
          <Input placeholder="Password" type="password" />
          <Button className="w-full" onClick={onLogin}>Login</Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default function DashboardTemplate() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("dashboard");

  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;
()() {
  const [page, setPage] = useState("dashboard");

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-4 flex flex-col gap-4">
        <h1 className="text-xl font-bold mb-4">Google Educational Link Pvt. Ltd</h1>
        <Button variant="outline" onClick={() => setPage("dashboard")}>Dashboard</Button>
        <Button variant="outline" onClick={() => setPage("visitors")}>Visitors</Button>
        <Button variant="outline" onClick={() => setPage("class")}>Class</Button>
        <Button variant="outline" onClick={() => setPage("apply")}>Apply</Button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        {page === "dashboard" && <Dashboard />}
        {page === "visitors" && <Visitors />}
        {page === "class" && <ClassPage />}
        {page === "apply" && <ApplyPage />}
      </main>
    </div>
  );
}

function Dashboard() {
  return (
    <Card>
      <CardContent className="p-6">
        <h2 className="text-2xl font-bold mb-2">Dashboard</h2>
        <p>Welcome to your office management panel.</p>
      </CardContent>
    </Card>
  );
}

function Visitors() {
  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        <h2 className="text-xl font-bold">Visitor Information</h2>
        <Input placeholder="Name" required />
        <Input placeholder="Address" required />
        <Input placeholder="Phone Number" required />
        <Input placeholder="Emergency Contact" required />
        <Input placeholder="Email" required />
        <Button className="w-full">Submit</Button>
      </CardContent>
    </Card>
  );
}

function ClassPage() {
  return (
    <Card>
      <CardContent className="p-6 space-y-4">
        <h2 className="text-xl font-bold">Class Schedule</h2>
        <p>Upcoming class schedules will appear here.</p>
        <Button className="w-full">Make Payment</Button>
      </CardContent>
    </Card>
  );
}

function ApplyPage() {
  const [section, setSection] = useState("academic");

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Application Process</h2>

      <div className="flex gap-2">
        <Button variant="outline" onClick={() => setSection("academic")}>Academic Documents</Button>
        <Button variant="outline" onClick={() => setSection("offer")}>Offer Letter</Button>
        <Button variant="outline" onClick={() => setSection("coe")}>Other Docs (COE/CAS)</Button>
        <Button variant="outline" onClick={() => setSection("noc")}>NOC</Button>
        <Button variant="outline" onClick={() => setSection("visa")}>Visa Lodge</Button>
        <Button variant="outline" onClick={() => setSection("decision")}>Decision</Button>
      </div>

      {section === "academic" && <AcademicDocs />}
      {section === "offer" && <OfferLetter />}
      {section === "coe" && <CoE />}
      {section === "noc" && <NOC />}
      {section === "visa" && <VisaLodge />}
      {section === "decision" && <Decision />}
    </div>
  );
}

function AcademicDocs() {
  return (
    <Card><CardContent className="p-6 space-y-4">
      <h3 className="text-lg font-bold">Upload Academic Documents</h3>
      <Input type="file" multiple />
      <Button>Upload</Button>
    </CardContent></Card>
  );
}

function OfferLetter() {
  return (
    <Card><CardContent className="p-6 space-y-4">
      <h3 className="text-lg font-bold">Offer Letter</h3>
      <Button>Apply</Button>
      <Button variant="secondary">Received</Button>
    </CardContent></Card>
  );
}

function CoE() {
  return (
    <Card><CardContent className="p-6 space-y-4">
      <h3 className="text-lg font-bold">Documents for COE/CAS</h3>
      <Input type="file" multiple />
      <Button>Upload</Button>
    </CardContent></Card>
  );
}

function NOC() {
  return (
    <Card><CardContent className="p-6 space-y-4">
      <h3 className="text-lg font-bold">NOC Status</h3>
      <Button>Apply</Button>
      <Button variant="secondary">Received</Button>
    </CardContent></Card>
  );
}

function VisaLodge() {
  return (
    <Card><CardContent className="p-6 space-y-4">
      <h3 className="text-lg font-bold">Visa Lodge</h3>
      <Textarea placeholder="Visa lodge details..." />
      <Button>Submit</Button>
    </CardContent></Card>
  );
}

function Decision() {
  return (
    <Card><CardContent className="p-6 space-y-4">
      <h3 className="text-lg font-bold">Visa Decision</h3>
      <Button>Visa Grant</Button>
      <Button variant="destructive">Rejected</Button>
    </CardContent></Card>
  );
}
