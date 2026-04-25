import { useState, useEffect } from "react";
import { MeetingProvider, useMeeting } from "@videosdk.live/react-sdk";

const authToken = "your_token_here";

const TimerView = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const { join } = useMeeting({
    onMeetingJoined: () => {
      setIsRunning(true);
    },
    onMeetingLeft: () => {
      setIsRunning(false);
      setSeconds(0);
    },
  });

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = (secs) => {
    const hrs = Math.floor(secs / 3600);
    const mins = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 gap-6">
      <h2 className="text-white text-2xl font-bold">Meeting Timer</h2>
      <p className="text-indigo-400 text-6xl font-mono">
        {formatTime(seconds)}
      </p>
      <button
        onClick={() => join()}
        className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 cursor-pointer"
      >
        Join Meeting
      </button>
    </div>
  );
};

const MeetingTimer = ({ meetingId }) => {
  return (
    <MeetingProvider
      config={{
        meetingId,
        micEnabled: true,
        webcamEnabled: true,
        name: "Vikas",
      }}
      token={authToken}
    >
      <TimerView />
    </MeetingProvider>
  );
};

export default MeetingTimer;