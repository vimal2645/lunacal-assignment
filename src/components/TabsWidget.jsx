import { useState } from 'react';

export default function TabsWidget() {
  const [activeTab, setActiveTab] = useState('about');
  const content = {
    about: "Hello! I'm Dave, your sales rep here from Salesforce. I've been working at this awesome company for 3 years now.",
    experiences: "I have extensive experience in sales, customer relations, and team management across multiple industries.",
    recommended: "Check out my latest projects and recommendations for your business growth."
  };
  return (
    <div>
      <div>
        <button onClick={() => setActiveTab('about')}>About Me</button>
        <button onClick={() => setActiveTab('experiences')}>Experiences</button>
        <button onClick={() => setActiveTab('recommended')}>Recommended</button>
      </div>
      <div>{content[activeTab]}</div>
    </div>
  );
}
