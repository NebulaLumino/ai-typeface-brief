'use client';
import { useState } from 'react';

export default function Home() {
const [BrandPersonality, setBrandPersonality] = useState('');
const [IntendedMedium, setIntendedMedium] = useState('');
const [CulturalContext, setCulturalContext] = useState('');
const [LegibilityRequirements, setLegibilityRequirements] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ brand_personality, intended_medium, cultural_context, legibility_requirements }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || 'No response');
    } catch(e: any) { setOutput('Error: ' + e.message); }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">Typeface Designer Brief</h1>
          <p className="text-gray-400 mb-8">Generate typeface design briefs with style direction.</p>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div><label className="block text-sm text-gray-400 mb-1">Brand Personality</label><input value={BrandPersonality} onChange={e=>setBrandPersonality(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter brand personality..." /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Intended Medium</label><input value={IntendedMedium} onChange={e=>setIntendedMedium(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter intended medium..." /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Cultural Context</label><input value={CulturalContext} onChange={e=>setCulturalContext(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter cultural context..." /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Legibility Requirements</label><input value={LegibilityRequirements} onChange={e=>setLegibilityRequirements(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" placeholder="Enter legibility requirements..." /></div>
            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-lg font-semibold text-white disabled:opacity-50 transition-opacity"
              style={backgroundColor: 'hsl(175,55%,45%)'}>
              {loading ? 'Generating...' : 'Generate'}
            </button>
          </form>
          {output && (
            <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-lg">
              <pre className="whitespace-pre-wrap text-sm text-gray-200">{output}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}