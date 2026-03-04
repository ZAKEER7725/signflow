import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">

      {/* ===== Hero Section ===== */}
      <section className="relative bg-linear-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl font-extrabold mb-6 leading-tight">
            Secure & Seamless <span className="text-yellow-300">Document Signing</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto mb-8 opacity-90">
            Upload, sign, and manage your documents digitally with complete security.
            Fast. Simple. Professional.
          </p>

          <div className="flex justify-center gap-4">
            <Link
              to="/signup"
              className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg shadow hover:scale-105 transition duration-300"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="px-6 py-3 border border-white rounded-lg hover:bg-white hover:text-indigo-600 transition duration-300"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* ===== Features Section ===== */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-14">
          Why Choose Our Platform?
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              title: "Secure Encryption",
              desc: "Your documents are encrypted end-to-end for maximum protection.",
            },
            {
              title: "Instant Sharing",
              desc: "Send documents to multiple recipients in seconds.",
            },
            {
              title: "Audit Trail",
              desc: "Track every action performed on your document with detailed logs.",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition duration-300"
            >
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== Call to Action ===== */}
      <section className="bg-indigo-600 text-white py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">
          Start Signing Documents Today 🚀
        </h2>
        <Link
          to="/signup"
          className="px-8 py-3 bg-white text-indigo-600 font-semibold rounded-lg shadow hover:scale-105 transition duration-300"
        >
          Create Free Account
        </Link>
      </section>

      {/* ===== Footer ===== */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center text-sm">
        © {new Date().getFullYear()} SignFlow. All rights reserved.
      </footer>

    </div>
  );
};

export default Home;