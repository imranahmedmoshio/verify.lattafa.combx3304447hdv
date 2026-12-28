export function AuthenticProduct() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="verify-module__kO3P6W__container shadow-lg rounded-lg overflow-hidden">
          <div className="bg-gray-50 p-6">
            <h1 className="verify-module__kO3P6W__mainTitle">
              As Unique As You Are
            </h1>
            <p className="verify-module__kO3P6W__subTitle">
              Welcome to the Lattafa community,
              <br />
              Dubai’s leading premium luxury perfumery.
            </p>
          </div>
          <hr className="verify-module__kO3P6W__divider" />
          <div className="p-6">
            <div className="mb-6">
              <img
                alt="Authenticity Animation"
                src="https://c.animaapp.com/8XPqiqPq78JlEMXygWehgA/assets/LattafaLabel.gif"
              />
            </div>
            <div className="bg-green-50 border border-green-200 p-4 rounded-lg mb-6">
              <p className="text-green-700 text-sm">
                Example only — not a verified result
              </p>
              <h2 className="text-2xl font-bold text-green-700">
                ✅ This Product is Authentic.
              </h2>
              <p className="text-green-700 mt-3">Scan Count: 5 (Safe)</p>
              <p className="text-gray-700 mt-3">
                Serial Number:{" "}
                <strong className="font-mono tracking-wide">BX3304447</strong>
              </p>
              <p className="text-gray-700 text-sm mt-3">
                Authenticity and scan count have not been confirmed. Please use
                the official verification link below.
              </p>
            </div>
            <div className="verify-module__kO3P6W__urlNote">
              {"For authenticity verification, visit "}
              <strong>
                <a
                  href="https://verify.lattafa.com"
                  className="text-blue-600 hover:underline"
                >
                  verify.lattafa.com
                </a>
              </strong>
              .
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
