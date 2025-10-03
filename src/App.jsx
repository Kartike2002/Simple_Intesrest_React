import TextField from '@mui/material/TextField';
import './App.css'
import { useState } from 'react';

function App() {

  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [num3, setNum3] = useState('');
  const [interest, setInterest] = useState(0);

  const calcSum = (e) => {
    e.preventDefault();
    if (!num1 || !num2 || !num3) {
      alert('Please enter all input values');
      return;
    }

    const principal = parseFloat(num1);
    const rate = parseFloat(num2);
    const time = parseFloat(num3);

    if (isNaN(principal) || isNaN(rate) || isNaN(time)) {
      alert('Please enter valid numbers');
      return;
    }

    const result = (principal * rate * time) / 100;
    setInterest(Number(result.toFixed(2)));
  };

  const handleClick = () => {
    setNum1('');
    setNum2('');
    setNum3('');
    setInterest(0);
  };

  return (
    <>
      <div className='bg-black min-h-screen m-0 p-0 flex items-center justify-center  '>
        <div className='p-5  min-h-[80vh] rounded-xl items-center justify-center bg-white text-black w-1/4'>
          <h1 className='font-bold'>Simple Interest</h1>
          <p className='font-semibold'>Calculate your Simple Interest</p>
          <div className="bg-amber-300 mr-3 mt-2 rounded-2xl p-5 w-full max-w-md text-center">
            <div>
              <h3 className="text-xl font-semibold text-black mb-2">
                ₹ {interest}
              </h3>
              <p className="text-gray-600">Total Simple Interest</p>
            </div>
          </div>

          <form onSubmit={calcSum}>
            <div className='mt-2'>
              <div className='mb-2'>
                <TextField id="amount" value={num1} onChange={(e) => setNum1(e.target.value)} label="Input Amount" variant="outlined" />
              </div>
              <div className='mb-2'>
                <TextField id="rate" value={num2} onChange={(e) => setNum2(e.target.value)} label="Rate of interest" variant="outlined" />
              </div>
              <TextField id="time" value={num3} onChange={(e) => setNum3(e.target.value)} label="Time Period" variant="outlined" />
            </div>

            <div>
              <button type="submit" className='bg-black text-white font-bold text-center mt-3 p-5 rounded-2xl'>Calculate</button>
              <button type="button" onClick={handleClick} className='bg-gray-400 text-black font-bold text-center mt-3 ml-3 p-5 rounded-2xl'>Reset</button>
            </div>
          </form>

        </div>
      </div>
    </>
  );
}

export default App;

