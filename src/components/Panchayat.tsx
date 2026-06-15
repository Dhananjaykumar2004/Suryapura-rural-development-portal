import React, { useState } from "react";
import { FileText, Loader2, QrCode, CheckCircle2, ShieldAlert, Sparkles, Building, ChevronRight, User } from "lucide-react";

interface CertificateReceipt {
  appId: string;
  applicantName: string;
  parentName: string;
  type: string;
  status: string;
  submittedAt: string;
  wardNo: string;
}

interface Ticket {
  ticketId: string;
  citizenName: string;
  category: string;
  msg: string;
  status: "Registered" | "In_Audit" | "Resolved";
  date: string;
}

interface PanchayatProps {
  language?: "hi" | "en";
}

export default function Panchayat({ language = "hi" }: PanchayatProps) {
  const [activeTab, setActiveTab] = useState<"certificate" | "grievance" | "tracker">("certificate");
  
  // 1. Certificate State
  const [certType, setCertType] = useState<string>("birth");
  const [applicantName, setApplicantName] = useState<string>("");
  const [parentName, setParentName] = useState<string>("");
  const [dobOrAddress, setDobOrAddress] = useState<string>("");
  const [ward, setWard] = useState<string>("Ward 3 (Suryapura block)");
  
  const [submittingCert, setSubmittingCert] = useState<boolean>(false);
  const [generatedReceipt, setGeneratedReceipt] = useState<CertificateReceipt | null>(null);
  const [certError, setCertError] = useState<string>("");

  // 2. Grievance State
  const [grievanceName, setGrievanceName] = useState<string>("");
  const [grievanceCategory, setGrievanceCategory] = useState<string>("Streetlight");
  const [complaintMsg, setComplaintMsg] = useState<string>("");
  
  const [submittingGrievance, setSubmittingGrievance] = useState<boolean>(false);
  const [latestTicket, setLatestTicket] = useState<Ticket | null>(null);
  const [grievanceError, setGrievanceError] = useState<string>("");

  // Tracking State
  const [trackedIdQuery, setTrackedIdQuery] = useState<string>("");
  const [trackedResult, setTrackedResult] = useState<Ticket | null>(null);

  const handleApplyCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !parentName || !dobOrAddress) {
      setCertError(language === "hi" ? "कृपया सभी आवश्यक फ़ील्ड भरें!" : "Please fill in all mandatory fields!");
      return;
    }
    setCertError("");
    setSubmittingCert(true);
    setTimeout(() => {
      setSubmittingCert(false);
      const appNumber = "SRV/CERT/" + Math.floor(Math.random() * 90000 + 10000);
      setGeneratedReceipt({
        appId: appNumber,
        applicantName,
        parentName,
        type: certType === "birth" 
          ? (language === "hi" ? "जन्म प्रमाण पत्र" : "Birth Certificate Office") 
          : (language === "hi" ? "मूल निवास प्रमाण पत्र" : "Domicile Certificate"),
        status: language === "hi" ? "स्वीकृत (24 घंटे में गारंटी)" : "Approved (Within 24 Hours)",
        submittedAt: new Date().toLocaleDateString(language === "hi" ? "hi-IN" : "en-US"),
        wardNo: ward
      });
      setApplicantName("");
      setParentName("");
      setDobOrAddress("");
    }, 1500);
  };

  const handleApplyGrievance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!grievanceName || !complaintMsg) {
      setGrievanceError(language === "hi" ? "कृपया शिकायत का विवरण और नाम अवश्य लिखें।" : "Please specify both your name and complaint details.");
      return;
    }
    setGrievanceError("");
    setSubmittingGrievance(true);
    setTimeout(() => {
      setSubmittingGrievance(false);
      const ticketNum = "SRV/GRV/" + Math.floor(Math.random() * 90000 + 10000);
      const newTkt: Ticket = {
        ticketId: ticketNum,
        citizenName: grievanceName,
        category: grievanceCategory === "Streetlight" 
          ? (language === "hi" ? "स्ट्रीट लाइट मरम्मत" : "Street Light Repairing") 
          : (language === "hi" ? "नल जल समस्या" : "Water Supply Issue"),
        msg: complaintMsg,
        status: "Registered",
        date: new Date().toLocaleDateString(language === "hi" ? "hi-IN" : "en-US")
      };
      setLatestTicket(newTkt);
      setGrievanceName("");
      setComplaintMsg("");
    }, 1200);
  };

  const handleTrackTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackedIdQuery.trim()) return;

    if (latestTicket && trackedIdQuery.trim().toUpperCase() === latestTicket.ticketId) {
      setTrackedResult(latestTicket);
    } else if (trackedIdQuery.trim().toLowerCase().includes("grv")) {
      setTrackedResult({
        ticketId: trackedIdQuery.trim().toUpperCase(),
        citizenName: language === "hi" ? "राधेश्याम विश्वकर्मा" : "Radheshyam Vishwakarma",
        category: language === "hi" ? "पेयजल लीक" : "Drinking Water Leakage",
        msg: language === "hi" ? "वार्ड २ में सामुदायिक नल रिसाव।" : "Community pipeline burst in ward block 2.",
        status: "Resolved",
        date: "08/06/2026"
      });
    } else {
      setTrackedResult({
        ticketId: "SRV/GRV/73822",
        citizenName: language === "hi" ? "श्रीमती कांति देवी" : "Smt. Kanti Devi",
        category: language === "hi" ? "सोलर लाइट सौर खम्भा" : "Solar Light Post maintenance",
        msg: language === "hi" ? "गली ६ में सौर लैंप स्वतः चालू नहीं हो रहा है।" : "Auto daylight sensors not engaging on pole #6.",
        status: "In_Audit",
        date: "14/06/2026"
      });
    }
  };

  return (
    <section id="panchayat" className="py-16 bg-white border-b border-amber-900/5 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 text-left">
          <span className="text-xs uppercase tracking-widest font-bold text-amber-800 bg-amber-100 px-3 py-1 rounded">
            {language === "hi" ? "डिजिटल पंचायत सेवाएं" : "E-Governance Services Window"}
          </span>
          <h2 className="text-3xl font-bold text-slate-950 mt-3 text-center">
            {language === "hi" ? "ग्राम पंचायत सूर्यपुरा: ऑनलाइन नागरिक खिड़की" : "Gram Panchayat Suryapura: Citizen Digital Window"}
          </h2>
          <p className="text-slate-650 text-slate-600 text-sm mt-3 text-center">
            {language === "hi" 
              ? "ग्राम पंचायत कार्यालय के चक्कर लगाने से पूर्ण मुक्ति! अपनी प्रमाण पत्र आवेदन सेवा का उपयोग करें अथवा किसी भी सार्वजनिक असुविधा की शिकायत दर्ज कर उसकी स्थिति को लाइव ट्रैक करें।"
              : "Liberties for public welfare. Complete birth or residency request profiles instantly, and file street level service grievances with live audits."}
          </p>
        </div>

        {/* Dynamic Functional Tabs Selector */}
        <div className="flex flex-col sm:flex-row justify-center border-b border-slate-250 border-slate-200 mb-8 max-w-lg mx-auto gap-2">
          <button
            onClick={() => setActiveTab("certificate")}
            className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all cursor-pointer px-4 ${
              activeTab === "certificate" 
                ? "border-amber-800 text-amber-800" 
                : "border-transparent text-slate-400 hover:text-slate-700"
            }`}
          >
            {language === "hi" ? "आधिकारिक प्रमाण पत्र" : "Official Certificates"}
          </button>
          <button
            onClick={() => setActiveTab("grievance")}
            className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all cursor-pointer px-4 ${
              activeTab === "grievance" 
                ? "border-amber-800 text-amber-800" 
                : "border-transparent text-slate-400 hover:text-slate-700"
            }`}
          >
            {language === "hi" ? "शिकायत निवारण डेस्क" : "Grievance Desk"}
          </button>
          <button
            onClick={() => setActiveTab("tracker")}
            className={`pb-3 text-xs sm:text-sm font-bold border-b-2 transition-all cursor-pointer px-4 ${
              activeTab === "tracker" 
                ? "border-amber-800 text-amber-800" 
                : "border-transparent text-slate-400 hover:text-slate-700"
            }`}
          >
            {language === "hi" ? "आवेदन ट्रैक करें" : "Track Reference"}
          </button>
        </div>

        {/* 1. Main Content Layout Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Active Work Flow Form (left 7 cols) */}
          <div className="lg:col-span-7 bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-200 text-left">
            
            {activeTab === "certificate" && (
              <div className="space-y-5">
                <div className="flex items-center space-x-2 text-slate-900 mb-1">
                  <FileText className="w-5 h-5 text-amber-700" />
                  <h3 className="font-bold text-lg">
                    {language === "hi" ? "प्रमाण पत्र आवेदन खिड़की" : "Certificate Application Desk"}
                  </h3>
                </div>
                <p className="text-xs text-slate-500">
                  {language === "hi" 
                    ? "कृपया सही मूल विवरण भरें। पंचायत डेटाबेस के माध्यम से आधार सत्यापन उपरांत आपके रिकॉर्ड दर्ज कर दिए जाएंगे।" 
                    : "Fill in the verified bio-data. Records will sync against local registry indexes for instant clearance."}
                </p>

                {certError && (
                  <div className="bg-red-50 text-red-800 p-3 rounded-lg text-xs font-semibold border border-red-200 flex items-center space-x-1">
                    <ShieldAlert className="w-4 h-4" />
                    <span>{certError}</span>
                  </div>
                )}

                <form onSubmit={handleApplyCertificate} className="space-y-4 text-xs text-slate-705 text-slate-700">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">
                        {language === "hi" ? "प्रमाण पत्र श्रेणी" : "Certificate Category"}
                      </label>
                      <select 
                        value={certType}
                        onChange={(e) => setCertType(e.target.value)}
                        className="w-full bg-white border border-slate-200 py-2.5 px-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500 font-sans"
                      >
                        <option value="birth">{language === "hi" ? "जन्म प्रमाण पत्र" : "Birth Registration Card"}</option>
                        <option value="residence">{language === "hi" ? "निवास प्रमाण पत्र" : "Domicile Certificate"}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">
                        {language === "hi" ? "वार्ड संख्या" : "Ward Designation"}
                      </label>
                      <select 
                        value={ward} 
                        onChange={(e) => setWard(e.target.value)}
                        className="w-full bg-white border border-slate-200 py-2.5 px-3 rounded-lg font-sans"
                      >
                        <option value="Ward 1 (Suryapura Town)">{language === "hi" ? "वार्ड संख्या १ (सूर्यपुरा मुख्य)" : "Ward 1 (Main Town Area)"}</option>
                        <option value="Ward 2 (Suryapura Purvanchal)">{language === "hi" ? "वार्ड संख्या २ (पूर्वांचल ब्लॉक)" : "Ward 2 (Eastern Blocks)"}</option>
                        <option value="Ward 3 (Kalyanpur corridor)">{language === "hi" ? "वार्ड संख्या ३ (कल्याणपुर वार्ड)" : "Ward 3 (Kalyanpur corridor)"}</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">
                        {language === "hi" ? "आवेदक का पूरा नाम*" : "Applicant Full Name*"}
                      </label>
                      <input 
                        type="text" 
                        placeholder={language === "hi" ? "जैसे: राहुल यादव" : "E.g., Dhananjay Yadav"} 
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        className="w-full bg-white border border-slate-200 py-2.5 px-3 rounded-lg font-sans"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">
                        {language === "hi" ? "पिता / माता का नाम*" : "Parent/Guardian's Name*"}
                      </label>
                      <input 
                        type="text" 
                        placeholder={language === "hi" ? "जैसे: रामजी यादव" : "E.g., Devendra Yadav"} 
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        className="w-full bg-white border border-slate-200 py-2.5 px-3 rounded-lg font-sans"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-600 font-semibold mb-1">
                      {certType === "birth" 
                        ? (language === "hi" ? "जन्म तारीख*" : "Date of Birth*") 
                        : (language === "hi" ? "सूर्यपुरा का पता*" : "Suryapura Residential Address*")}
                    </label>
                    <input 
                      type={certType === "birth" ? "date" : "text"} 
                      placeholder={certType === "birth" ? "" : (language === "hi" ? "मकान सं. १२, पुराना कुआं चौक, सूर्यपुरा" : "H No 12, Old Gate, Suryapura")}
                      value={dobOrAddress}
                      onChange={(e) => setDobOrAddress(e.target.value)}
                      className="w-full bg-white border border-slate-200 py-2.5 px-3 rounded-lg font-sans"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-amber-800 hover:bg-amber-900 text-white font-bold py-3 rounded-lg transition-colors cursor-pointer flex items-center justify-center space-x-2"
                  >
                    {submittingCert ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white mr-2" />
                        <span>{language === "hi" ? "जांच और डिजिटल हस्ताक्षर प्रक्रिया में है.." : "Verifying & signing digital token.."}</span>
                      </>
                    ) : (
                      <span>{language === "hi" ? "आवेदन सबमिट करें" : "Submit Verification Packet"}</span>
                    )}
                  </button>
                </form>
              </div>
            )}

            {activeTab === "grievance" && (
              <div className="space-y-5">
                <div className="flex items-center space-x-2 text-slate-900 mb-1">
                  <ShieldAlert className="w-5 h-5 text-rose-600" />
                  <h3 className="font-bold text-lg">
                    {language === "hi" ? "शिकायत निवारण पंजीकरण डेस्क" : "Welfare Grievance Registration"}
                  </h3>
                </div>
                <p className="text-xs text-slate-500">
                  {language === "hi" 
                    ? "सड़क बत्ती, पेय जल नल, कचरा प्रबंधन या विद्यालय रखरखाव संबंधी शिकायतों को ग्राम वार्ड प्रभारी तत्काल निपटाएंगे।" 
                    : "Welfare inspectors will address local issues regarding streetlighting, pipes, and primary classrooms within 48 hours."}
                </p>

                {grievanceError && (
                  <div className="bg-red-50 text-red-800 p-3 rounded-lg text-xs font-semibold border border-red-200 flex items-center space-x-1">
                    <ShieldAlert className="w-4 h-4" />
                    <span>{grievanceError}</span>
                  </div>
                )}

                <form onSubmit={handleApplyGrievance} className="space-y-4 text-xs text-slate-700">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">
                        {language === "hi" ? "शिकायतकर्ता का नाम" : "Your Name"}
                      </label>
                      <input 
                        type="text" 
                        placeholder={language === "hi" ? "जैसे: हरीश विश्वकर्मा" : "E.g., Harish Vishwakarma"}
                        value={grievanceName}
                        onChange={(e) => setGrievanceName(e.target.value)}
                        className="w-full bg-white border border-slate-200 py-2.5 px-3 rounded-lg font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-600 font-semibold mb-1">
                        {language === "hi" ? "समस्या श्रेणी" : "Issue Category"}
                      </label>
                      <select 
                        value={grievanceCategory} 
                        onChange={(e) => setGrievanceCategory(e.target.value)}
                        className="w-full bg-white border border-slate-200 py-2.5 px-3 rounded-lg font-sans"
                      >
                        <option value="Streetlight">{language === "hi" ? "सामुदायिक सौर स्ट्रीट लाइट" : "Solar Streetlights Repair"}</option>
                        <option value="Water Supply">{language === "hi" ? "नल-जल पेयजल लीक" : "Tap Water supply leaks"}</option>
                        <option value="Road Damage">{language === "hi" ? "सड़क टूट-फूट मरम्मत" : "Road / Path Damages"}</option>
                        <option value="School Facilities">{language === "hi" ? "स्मार्ट स्कूल रखरखाव" : "Primary School maintenance"}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-600 font-semibold mb-1">
                      {language === "hi" ? "शिकायत का विस्तृत विवरण*" : "Detailed Complaint Description*"}
                    </label>
                    <textarea 
                      rows={3}
                      placeholder={language === "hi" 
                        ? "समस्या का स्पष्ट पता और संक्षिप्त विवरण लिखें ताकि वार्ड निरीक्षक सीधे वहाँ पहुँच सकें।" 
                        : "State the address location and description clearly for fast deployment on site."}
                      value={complaintMsg}
                      onChange={(e) => setComplaintMsg(e.target.value)}
                      className="w-full bg-white border border-slate-200 py-2.5 px-3 rounded-lg focus:outline-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-3 rounded-lg transition-colors cursor-pointer flex items-center justify-center space-x-2"
                  >
                    {submittingGrievance ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white mr-2" />
                        <span>{language === "hi" ? "सुरक्षित सर्वर पर शिकायत दर्ज कर रहे हैं.." : "Queueing grievance on encrypted servers.."}</span>
                      </>
                    ) : (
                      <span>{language === "hi" ? "शिकायत दर्ज करें" : "Register Official Grievance Token"}</span>
                    )}
                  </button>
                </form>
              </div>
            )}

            {activeTab === "tracker" && (
              <div className="space-y-5">
                <div className="flex items-center space-x-2 text-slate-900 mb-1">
                  <Building className="w-5 h-5 text-emerald-800" />
                  <h3 className="font-bold text-lg">
                    {language === "hi" ? "शिकायत / प्रमाण पत्र लाइव ट्रैकर" : "Track Grievances & Certificates"}
                  </h3>
                </div>
                <p className="text-xs text-slate-500">
                  {language === "hi" 
                    ? "शिकायत रसीद संख्या (जैसे SRV/GRV/12345 या SRV/CERT/12345) दर्ज करके वर्तमान निस्तारण स्थिति देखें।" 
                    : "Enter your reference number (E.g. SRV/GRV/73822) to review progress states."}
                </p>

                <form onSubmit={handleTrackTicket} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-slate-600 font-semibold mb-1">
                      {language === "hi" ? "दस्तावेज़ या शिकायत रेफरेंस नंबर" : "Token Document or Grievance Reference ID"}
                    </label>
                    <div className="flex space-x-2">
                      <input 
                        type="text" 
                        placeholder="SRV/GRV/73822"
                        value={trackedIdQuery}
                        onChange={(e) => setTrackedIdQuery(e.target.value)}
                        className="flex-1 bg-white border border-slate-200 py-2.5 px-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500 font-sans text-xs"
                      />
                      <button 
                        type="submit"
                        className="bg-slate-800 hover:bg-slate-900 text-white font-bold px-5 rounded-lg transition-colors cursor-pointer"
                      >
                        {language === "hi" ? "खोजें" : "Search"}
                      </button>
                    </div>
                  </div>
                </form>

                {/* Track results visual timeline */}
                {trackedResult && (
                  <div className="mt-6 border border-slate-200 rounded-xl p-5 bg-white space-y-4 animate-fade-in text-left">
                    <div className="flex items-center justify-between border-b pb-2">
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold block">
                          {language === "hi" ? `रेफरेंस: ${trackedResult.ticketId}` : `Ref: ${trackedResult.ticketId}`}
                        </span>
                        <h4 className="font-bold text-slate-900 text-sm">{trackedResult.category}</h4>
                      </div>
                      <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                        trackedResult.status === "Resolved" 
                          ? "bg-emerald-100 text-emerald-800" 
                          : "bg-amber-100 text-amber-800"
                      }`}>
                        {trackedResult.status === "Resolved" 
                          ? (language === "hi" ? "समाधान पूर्ण" : "Resolved") 
                          : (language === "hi" ? "जांच जारी" : "Under Investigation")}
                      </span>
                    </div>

                    <p className="text-xs text-slate-650 text-slate-600">
                      <strong>{language === "hi" ? "नागरिक:" : "Citizen Name:"}</strong> {trackedResult.citizenName} | <strong>{language === "hi" ? "विवरण:" : "Statement:"}</strong> {trackedResult.msg}
                    </p>

                    {/* Step Timeline */}
                    <div className="pt-4 border-t flex justify-between items-center text-[10px] text-slate-400 font-semibold relative">
                      <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 z-0"></div>
                      
                      <div className="z-10 bg-white px-2 text-center">
                        <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto mb-1 text-[8px]">✔</span>
                        <span className="text-emerald-800 font-bold">
                          {language === "hi" ? "1. दर्ज" : "1. Logged"}
                        </span>
                      </div>
                      
                      <div className="z-10 bg-white px-2 text-center">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center mx-auto mb-1 text-[8px] ${
                          trackedResult.status === "Resolved" || trackedResult.status === "In_Audit" 
                            ? "bg-emerald-600 text-white" 
                            : "bg-slate-300 text-slate-500"
                        }`}>
                          {trackedResult.status === "Resolved" || trackedResult.status === "In_Audit" ? "✔" : "2"}
                        </span>
                        <span className={trackedResult.status === "In_Audit" ? "text-amber-700 animate-pulse font-extrabold" : "text-slate-500"}>
                          {language === "hi" ? "2. जांच" : "2. Auditing"}
                        </span>
                      </div>

                      <div className="z-10 bg-white px-2 text-center">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center mx-auto mb-1 text-[8px] ${
                          trackedResult.status === "Resolved" 
                            ? "bg-emerald-600 text-white" 
                            : "bg-slate-300 text-slate-500"
                        }`}>
                          {trackedResult.status === "Resolved" ? "✔" : "3"}
                        </span>
                        <span className={trackedResult.status === "Resolved" ? "text-emerald-800 font-bold" : "text-slate-500"}>
                          {language === "hi" ? "3. समाधान" : "3. Resolved"}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Verification receipt side block (right 5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            
            {generatedReceipt ? (
              <div className="bg-white rounded-xl shadow-lg border-2 border-emerald-500 p-5 w-full max-w-sm relative overflow-hidden text-left animate-fade-in divide-y divide-slate-100">
                
                {/* Visual stamp backdrop */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-4 border-emerald-600/10 text-emerald-600/10 rounded-full w-40 h-40 flex items-center justify-center text-xs font-mono font-bold rotate-[15deg] uppercase pointer-events-none select-none">
                  Suryapura Approved
                </div>

                <div className="pb-3 text-center">
                  <div className="inline-flex p-2 bg-emerald-100 text-emerald-800 rounded-full mx-auto mb-2">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-emerald-900 text-sm">
                    {language === "hi" ? "डिजिटल रसीद जारी" : "Digital Receipt Issued"}
                  </h4>
                  <p className="text-[10px] text-slate-400">
                    {language === "hi" ? "ग्राम पंचायत प्रशासनिक प्रणाली, भारत सरकार" : "Gram Panchayat IT Cell, Government of India"}
                  </p>
                </div>

                <div className="py-4 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">{language === "hi" ? "आवेदन सं (ID):" : "App Token ID:"}</span>
                    <span className="font-mono font-bold text-slate-800">{generatedReceipt.appId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">{language === "hi" ? "प्रकार (Type):" : "Certificate Class:"}</span>
                    <span className="font-bold text-slate-800">{generatedReceipt.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">{language === "hi" ? "आवेदक (Applicant):" : "Applicant Name:"}</span>
                    <span className="font-bold text-slate-800">{generatedReceipt.applicantName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">{language === "hi" ? "पिता/माता (Parent):" : "Primary Parent:"}</span>
                    <span className="font-bold text-slate-800">{generatedReceipt.parentName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">{language === "hi" ? "वार्ड (Ward):" : "Village Ward:"}</span>
                    <span className="font-bold text-slate-850 text-slate-800">{generatedReceipt.wardNo.split(" (")[0]}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">{language === "hi" ? "दिनांक (Date):" : "Registry Date:"}</span>
                    <span className="font-bold text-slate-800">{generatedReceipt.submittedAt}</span>
                  </div>
                </div>

                {/* QR Code container representing digital features */}
                <div className="pt-4 flex items-center justify-between bg-slate-50 p-3 rounded-lg mt-2">
                  <div className="space-y-1 text-left">
                    <span className="text-[10px] font-extrabold text-emerald-800 flex items-center">
                      <Sparkles className="w-3 h-3 text-amber-500 mr-1 animate-pulse" />
                      <span>{language === "hi" ? "डिजिटल हस्ताक्षरित" : "Digitally Secured"}</span>
                    </span>
                    <p className="text-[9px] text-slate-400 leading-snug">
                      {language === "hi" ? "यह टोकन पंचायत डेटाबेस पर सुरक्षित रूप से सत्यापित है।" : "Authorized and immediately retrievable via national DigiLocker systems."}
                    </p>
                  </div>
                  <div className="p-1 bg-white border rounded">
                    <QrCode className="w-10 h-10 text-slate-800" />
                  </div>
                </div>

                <button 
                  onClick={() => setGeneratedReceipt(null)}
                  className="w-full mt-4 bg-slate-800 hover:bg-slate-900 text-white font-bold py-2 rounded text-xs transition-colors cursor-pointer text-center"
                >
                  {language === "hi" ? "नया आवेदन करें" : "Deploy New Application"}
                </button>

              </div>
            ) : latestTicket ? (
              <div className="bg-slate-900 text-white rounded-xl p-5 w-full max-w-sm text-left border border-white/10 relative">
                <div className="absolute top-4 right-4 text-[10px] bg-amber-500 text-amber-900 font-extrabold px-2 py-0.5 rounded shadow">
                  {language === "hi" ? "सक्रिय शिकायत" : "Live Grievance"}
                </div>
                
                <h4 className="font-bold text-sm text-amber-400 flex items-center mb-1">
                  <span>{language === "hi" ? "शिकायत रसीद संख्या" : "Welfare Ticket number"}</span>
                </h4>
                <p className="font-mono text-xs font-bold text-slate-300">{latestTicket.ticketId}</p>
                
                <div className="h-px bg-white/10 my-3"></div>
                
                <div className="space-y-1.5 text-xs text-slate-300">
                  <p><strong>{language === "hi" ? "समस्या:" : "Category:"}</strong> {latestTicket.category}</p>
                  <p><strong>{language === "hi" ? "विवरण:" : "Details:"}</strong> {latestTicket.msg}</p>
                  <p><strong>{language === "hi" ? "स्थिति:" : "Core Status:"}</strong> <span className="text-emerald-400 font-bold">1. Registered</span></p>
                </div>
                
                <p className="text-[10px] text-slate-400 mt-4 leading-relaxed">
                  {language === "hi" 
                    ? "*इस रसीद संख्या को ट्रैकर में खोज कर समाधान की प्रगति कभी भी जाँची जा सकती है।" 
                    : "*Query this ticket ID in the tracking window to evaluate live inspections."}
                </p>

                <div className="mt-4 flex space-x-2 text-xs">
                  <button 
                    onClick={() => {
                      setTrackedIdQuery(latestTicket.ticketId);
                      setActiveTab("tracker");
                      setTrackedResult(latestTicket);
                    }}
                    className="flex-1 text-center bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 rounded transition-colors cursor-pointer"
                  >
                    {language === "hi" ? "ट्रैक करें" : "Track Token"}
                  </button>
                  <button 
                    onClick={() => setLatestTicket(null)}
                    className="bg-white/10 hover:bg-white/20 text-white px-3 rounded transition-colors cursor-pointer"
                  >
                    {language === "hi" ? "हटाएँ" : "Clear"}
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-amber-50/50 p-6 rounded-xl border border-dashed border-amber-900/10 text-center max-w-sm w-full font-sans">
                <Building className="w-12 h-12 text-amber-900/20 mx-auto mb-3" />
                <h4 className="font-bold text-amber-950 text-xs uppercase tracking-wider">
                  {language === "hi" ? "डिजिटल विंडो उपलब्ध" : "Live Receipt Window"}
                </h4>
                <p className="text-[11px] text-slate-505 text-slate-500 leading-relaxed mt-1">
                  {language === "hi" 
                    ? "यहाँ आपके डिजिटल आवेदन पूर्ण होते ही स्व-उत्पन्न बारकोड और QR रसीद जारी कर दी जाएगी।" 
                    : "Barcode tokens and automated PDF receipts will formulate here upon submitting live forms."}
                </p>
              </div>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}
