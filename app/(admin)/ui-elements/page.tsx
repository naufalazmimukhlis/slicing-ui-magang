export default function UiElementsPage() {
  return (
    <div className="pb-10">
      <div className="mb-6">
        <h2 className="text-[28px] font-bold text-[#202224] tracking-tight">UI Elements</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Buttons */}
        <div className="bg-white rounded-[20px] shadow-sm p-6">
          <h3 className="text-[16px] font-bold text-[#202224] mb-5">Buttons</h3>
          <div className="flex flex-wrap gap-3">
            {["Primary", "Success", "Warning", "Danger", "Info"].map((label, i) => {
              const colors = ["#4880FF", "#4AD991", "#FEC53D", "#F93C65", "#8280FF"];
              return (
                <button key={label} className="px-5 py-2.5 rounded-xl font-bold text-[13px] text-white transition-opacity hover:opacity-90" style={{ backgroundColor: colors[i] }}>
                  {label}
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {["Primary", "Success", "Danger"].map((label, i) => {
              const colors = ["#4880FF", "#4AD991", "#F93C65"];
              return (
                <button key={label} className="px-5 py-2.5 rounded-xl font-bold text-[13px] border-2 transition-all hover:opacity-80" style={{ borderColor: colors[i], color: colors[i] }}>
                  {label} Outline
                </button>
              );
            })}
          </div>
        </div>

        {/* Badges */}
        <div className="bg-white rounded-[20px] shadow-sm p-6">
          <h3 className="text-[16px] font-bold text-[#202224] mb-5">Badges & Status</h3>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Delivered", cls: "badge badge-delivered" },
              { label: "Pending", cls: "badge badge-pending" },
              { label: "Rejected", cls: "badge badge-rejected" },
              { label: "Active", cls: "badge bg-[#4880FF20] text-[#4880FF]" },
              { label: "Inactive", cls: "badge bg-gray-100 text-gray-500" },
            ].map((b) => (
              <span key={b.label} className={b.cls}>{b.label}</span>
            ))}
          </div>
        </div>

        {/* Cards */}
        <div className="bg-white rounded-[20px] shadow-sm p-6">
          <h3 className="text-[16px] font-bold text-[#202224] mb-5">Stat Cards</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Total Users", value: "40,689", color: "#8280FF", bg: "#8280FF20", icon: "fas fa-users" },
              { label: "Total Sales", value: "$89,000", color: "#4AD991", bg: "#4AD99120", icon: "fas fa-chart-line" },
            ].map((s, i) => (
              <div key={i} className="bg-[#F5F6FA] rounded-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: s.bg, color: s.color }}>
                  <i className={`${s.icon} text-[16px]`}></i>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-gray-400">{s.label}</p>
                  <p className="text-[16px] font-bold text-[#202224]">{s.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alerts */}
        <div className="bg-white rounded-[20px] shadow-sm p-6">
          <h3 className="text-[16px] font-bold text-[#202224] mb-5">Alerts</h3>
          <div className="flex flex-col gap-3">
            {[
              { label: "Success!", msg: "Your changes have been saved.", color: "#4AD991", bg: "#4AD99115", icon: "fas fa-check-circle" },
              { label: "Warning!", msg: "Please review your settings.", color: "#FEC53D", bg: "#FEC53D15", icon: "fas fa-exclamation-triangle" },
              { label: "Error!", msg: "Something went wrong.", color: "#F93C65", bg: "#F93C6515", icon: "fas fa-times-circle" },
            ].map((a) => (
              <div key={a.label} className="flex items-start gap-3 p-4 rounded-xl" style={{ backgroundColor: a.bg }}>
                <i className={`${a.icon} text-[16px] mt-0.5`} style={{ color: a.color }}></i>
                <div>
                  <p className="text-[13px] font-bold" style={{ color: a.color }}>{a.label}</p>
                  <p className="text-[12px] font-semibold text-gray-500">{a.msg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form Elements */}
        <div className="bg-white rounded-[20px] shadow-sm p-6 md:col-span-2">
          <h3 className="text-[16px] font-bold text-[#202224] mb-5">Form Elements</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-wide mb-2 block">Text Input</label>
              <input type="text" placeholder="Enter text..." className="w-full bg-[#F5F6FA] border border-gray-200 rounded-xl px-4 py-3 text-[13px] focus:outline-none focus:border-[#4880FF]" />
            </div>
            <div>
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-wide mb-2 block">Select</label>
              <select className="w-full bg-[#F5F6FA] border border-gray-200 rounded-xl px-4 py-3 text-[13px] focus:outline-none focus:border-[#4880FF]">
                <option>Option 1</option><option>Option 2</option>
              </select>
            </div>
            <div>
              <label className="text-[12px] font-bold text-gray-400 uppercase tracking-wide mb-2 block">Search Input</label>
              <div className="relative">
                <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm"></i>
                <input type="text" placeholder="Search..." className="w-full pl-9 pr-4 py-3 bg-[#F5F6FA] border border-gray-200 rounded-xl text-[13px] focus:outline-none focus:border-[#4880FF]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
