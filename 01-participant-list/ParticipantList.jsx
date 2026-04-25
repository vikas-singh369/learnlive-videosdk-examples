import { useState } from "react";
import { MeetingProvider, useMeeting } from "@videosdk.live/react-sdk";

const authToken = "your_token_here";

const ParticipantListView = () => {
  const { participants } = useMeeting();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900">
      <h2 className="text-white text-2xl font-bold mb-6">
        Participants in Meeting
      </h2>
      {[...participants.values()].length === 0 ? (
        <p className="text-gray-400">No participants yet...</p>
      ) : (
        <ul className="w-96">
          {[...participants.values()].map((participant) => (
            <li
              key={participant.id}
              className="flex justify-between items-center bg-gray-800 text-white px-4 py-3 rounded-xl mb-2"
            >
              <span>{participant.displayName}</span>
              <span className="text-sm text-gray-400">
                Mic: {participant.micOn ? "ON" : "OFF"} | Cam:{" "}
                {participant.webcamOn ? "ON" : "OFF"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const ParticipantList = ({ meetingId }) => {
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
      <ParticipantListView />
    </MeetingProvider>
  );
};

export default ParticipantList;
