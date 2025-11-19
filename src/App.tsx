import './App.css'
import { HeroUIProvider } from "@heroui/react";
import { Progress } from "@heroui/progress";
import { Switch } from "@heroui/react";
import Test from './components/Test/Test';
import { useState } from 'react';
import CountTests from './components/CountTests/CountTests';

function App() {
  const [isSwith, setIsSwitch] = useState(false)

  return (
    <HeroUIProvider>
      <div className='h-screen flex flex-col items-center justify-center row'>
        {/* <Progress aria-label="Loading..." className="max-w-md" value={60} /> */}
        {/* <Switch classNames={{
          thumb: 'bg-red-600'
        }} isSelected={isSwith} onValueChange={(value) => setIsSwitch(value)} aria-label="Automatic updates" /> */}
        {/* <Test disableBtn={isSwith} /> */}

        <CountTests />
      </div>
    </HeroUIProvider>
  )
}

export default App
