import { useState, useCallback, useEffect, useRef } from "react";
import toast, { Toaster } from "react-hot-toast";
import "./App.css";

function App() {
  const [length, setlength] = useState(8);
  const [numbers, setnumbers] = useState(false);
  const [symbols, setsymbols] = useState(false);
  const [lowercase, setlowercase] = useState(false);
  const [uppercase, setuppercase] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setpassword] = useState("");

  const passwordRef = useRef(null);

  const generatepassword = useCallback(() => {
    let pass = "";
    let str = "";
    if (lowercase) str += "abcdefghijklmnopqrstuvwxyz";
    if (uppercase) str += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (numbers) str += "0123456789";
    if (symbols) str += "!@#$%^&*()_+";

    for (let index = 0; index < length; index++) {
      const char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }
    setpassword(pass);
  }, [length, numbers, symbols, lowercase, uppercase]);

  // for auto generatepassword

  // useEffect(() => {
  //   generatepassword();
  // }, [length, numbers, symbols, lowercase, uppercase]);

  //copyPassword to clipboard
  const copyPasswordtoclipboard = async () => {
    if (!password) {
      toast.error("Generate password first!");
      return;
    }

    try {
      await navigator.clipboard.writeText(password);
      passwordRef.current?.select();
      toast.success("Password copied!");
    } catch (error) {
      toast.error("Failed to copy!");
    }
  };
  return (
    <div className="min-h-screen  flex items-center justify-center bg-gray-900">
      <div className="  mx-auto shadow-md rounded-lg px-4 py-3  bg-gray-800 text-orange-100">
        <h3 className="text-white text-2xl font-bold text-center">
          Password Generator{" "}
        </h3>
        <div className="flex shadow  overflow-hidden mb-4">
          <input
            ref={passwordRef}
            type={showPassword ? "text" : "password"}
            readOnly
            placeholder="password"
            value={password}
            className="outline-none w-full py-1 px-3"
          />
          <button
            className="outline-none bg-gray-700 text-white px-3 py-1.5 hover:bg-gray-500"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? "🙈" : "👁"}
          </button>
          <button
            className="outline-none bg-blue-700 text-white px-3 py-1.5 shrink-0 hover:bg-blue-500"
            onClick={copyPasswordtoclipboard}
          >
            Copy
          </button>
          <Toaster />
        </div>
        <div className="flex flex-col sm:flex-row text-sm gap-3 items-center justify-center">
          <input
            type="range"
            min={8}
            max={100}
            value={length}
            className="cursor-pointer  "
            onChange={(e) => setlength(Number(e.target.value))}
          />
          <label className="font-bold">
            Lenath:{" "}
            <span className="text-red-400 text-1xl ">{length}</span>{" "}
          </label>
          <div className="flex gap-2 flex-wrap    ">
            <div>
              <input
                type="checkbox"
                onChange={() => {
                  setnumbers((p) => !p);
                }}
              />
              <label htmlFor="number">Number</label>
            </div>
            <div>
              <input
                type="checkbox"
                onChange={() => {
                  setsymbols((p) => !p);
                }}
              />
              <label htmlFor="symbols">Specal Chareactor</label>
            </div>
            <div>
              <input
                type="checkbox"
                onChange={() => {
                  setuppercase((p) => !p);
                }}
              />
              <label htmlFor="uperCase">UperCase</label>
            </div>
            <div>
              <input
                type="checkbox"
                onChange={() => {
                  setlowercase((p) => !p);
                }}
              />
              <label htmlFor="lowerCase">LowerCase</label>
            </div>
          </div>
          <button
            onClick={generatepassword}
            className="bg-green-600 px-3 py-1 rounded"
          >
            Generate Password
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
