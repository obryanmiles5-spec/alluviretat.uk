const fs = require('fs');

let App = fs.readFileSync('src/App.tsx', 'utf8');

const targetNav = `
            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1">
              <button 
                onClick={() => setActiveTab('home')}
                className={\`relative px-3 py-2 text-[13px] font-semibold transition-all rounded-lg cursor-pointer \${
                  activeTab === 'home'
                    ? 'text-teal-600 bg-teal-50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }\`}
              >
                Home
              </button>
              
              {/* PRODUCTS DROPDOWN */}
              <div className="relative group">
                <button 
                  onClick={() => { setActiveTab('shop'); setSelectedCategory('All Peptides'); }}
                  className={\`relative px-3 py-2 text-[13px] font-semibold transition-all rounded-lg cursor-pointer flex items-center gap-1 \${
                    activeTab === 'shop'
                      ? 'text-teal-600 bg-teal-50'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }\`}
                >
                  Products
                  <ChevronDown className="h-3 w-3 opacity-50" />
                </button>
                <div className="absolute top-full left-0 pt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="bg-white border border-slate-200 rounded-xl shadow-lg py-2 overflow-hidden flex flex-col">
                    {CATEGORIES.map(cat => (
                      <button
                        key={cat}
                        onClick={() => {
                          setActiveTab('shop');
                          setSelectedCategory(cat);
                        }}
                        className="px-4 py-2 text-left text-[12px] font-semibold text-slate-600 hover:bg-teal-50 hover:text-teal-700 transition-colors cursor-pointer"
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button 
                onClick={() => setActiveTab('about')}
                className={\`relative px-3 py-2 text-[13px] font-semibold transition-all rounded-lg cursor-pointer \${
                  activeTab === 'about'
                    ? 'text-teal-600 bg-teal-50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }\`}
              >
                About
              </button>
              <button 
                onClick={() => setActiveTab('contact')}
                className={\`relative px-3 py-2 text-[13px] font-semibold transition-all rounded-lg cursor-pointer \${
                  activeTab === 'contact'
                    ? 'text-teal-600 bg-teal-50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }\`}
              >
                Contact
              </button>
              <button 
                onClick={() => setActiveTab('coa')}
                className={\`relative px-3 py-2 text-[13px] font-semibold transition-all rounded-lg cursor-pointer \${
                  activeTab === 'coa'
                    ? 'text-teal-600 bg-teal-50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }\`}
              >
                COA
              </button>
`;

const startIndex = App.indexOf('{/* Desktop Navigation Links */}');
const endIndex = App.indexOf('<button \n                onClick={() => {\n                  if (totalCartCount > 0) {', startIndex);

if (startIndex !== -1 && endIndex !== -1) {
  const newApp = App.substring(0, startIndex) + targetNav + '              ' + App.substring(endIndex);
  fs.writeFileSync('src/App.tsx', newApp);
  console.log("Successfully replaced desktop nav");
} else {
  console.error("Could not find start or end index");
  console.log("startIndex", startIndex);
  console.log("endIndex", endIndex);
}

// Same for mobile menu
const mobileStartIndex = App.indexOf('{/* Mobile Navigation Drawer */}');
const mobileEndIndex = App.indexOf('<button \n              onClick={() => {\n                setMobileMenuOpen(false);', mobileStartIndex);

if (mobileStartIndex !== -1 && mobileEndIndex !== -1) {
  App = fs.readFileSync('src/App.tsx', 'utf8'); // refresh

  const targetMobileNav = `
        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-5 py-4 space-y-2.5 animate-fadeIn">
            <button 
              onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
              className="block w-full text-left py-2 text-sm font-semibold text-slate-700 border-b border-slate-100 hover:text-teal-600 cursor-pointer"
            >
              Home
            </button>
            <div className="py-2 border-b border-slate-100">
              <span className="block text-sm font-semibold text-slate-900 mb-2">Products</span>
              <div className="pl-4 space-y-2 border-l-2 border-teal-100">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => {
                      setActiveTab('shop');
                      setSelectedCategory(cat);
                      setMobileMenuOpen(false);
                    }}
                    className="block w-full text-left py-1 text-[13px] font-medium text-slate-600 hover:text-teal-600 cursor-pointer"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <button 
              onClick={() => { setActiveTab('about'); setMobileMenuOpen(false); }}
              className="block w-full text-left py-2 text-sm font-semibold text-slate-700 border-b border-slate-100 hover:text-teal-600 cursor-pointer"
            >
              About
            </button>
            <button 
              onClick={() => { setActiveTab('contact'); setMobileMenuOpen(false); }}
              className="block w-full text-left py-2 text-sm font-semibold text-slate-700 border-b border-slate-100 hover:text-teal-600 cursor-pointer"
            >
              Contact Support
            </button>
            <button 
              onClick={() => { setActiveTab('coa'); setMobileMenuOpen(false); }}
              className="block w-full text-left py-2 text-sm font-semibold text-slate-700 border-b border-slate-100 hover:text-teal-600 cursor-pointer"
            >
              COA
            </button>
`;
  const newApp = App.substring(0, mobileStartIndex) + targetMobileNav + '            ' + App.substring(mobileEndIndex);
  fs.writeFileSync('src/App.tsx', newApp);
  console.log("Successfully replaced mobile nav");
} else {
  console.error("Could not find start or end index for mobile nav");
}

