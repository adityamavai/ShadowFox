import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { ArrowRight, Brain, Zap, TrendingUp, Download } from "lucide-react";

export default function Home() {
  // Sample data for visualizations
  const tokenProbabilityData = [
    { token: "future", probability: 0.28 },
    { token: "potential", probability: 0.18 },
    { token: "impact", probability: 0.15 },
    { token: "role", probability: 0.12 },
    { token: "growth", probability: 0.09 },
    { token: "change", probability: 0.08 },
    { token: "challenge", probability: 0.06 },
    { token: "benefit", probability: 0.04 },
  ];

  const contextualUnderstandingData = [
    { scenario: "Technical", score: 78 },
    { scenario: "Creative", score: 72 },
    { scenario: "Ethical", score: 65 },
    { scenario: "Narrative", score: 81 },
    { scenario: "Domain-Specific", score: 58 },
  ];

  const modelCapabilitiesData = [
    { name: "Text Generation", value: 85 },
    { name: "Context Understanding", value: 72 },
    { name: "Coherence", value: 78 },
    { name: "Creativity", value: 68 },
    { name: "Adaptability", value: 62 },
  ];

  const COLORS = ["#6B46C1", "#14B8A6", "#F59E0B", "#3B82F6", "#EC4899"];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200">
        <div className="container max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/manus-storage/shadowfox_logo_7a4696a5.png" alt="ShadowFox Logo" className="w-10 h-10" />
            <div>
              <h1 className="text-xl font-bold text-slate-900">ShadowFox</h1>
              <p className="text-xs text-slate-500">LM Analysis</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#overview" className="text-slate-600 hover:text-slate-900 transition">Overview</a>
            <a href="#analysis" className="text-slate-600 hover:text-slate-900 transition">Analysis</a>
            <a href="#insights" className="text-slate-600 hover:text-slate-900 transition">Insights</a>
            <a href="#download" className="text-slate-600 hover:text-slate-900 transition">Download</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute inset-0 z-0">
          <img src="/manus-storage/shadowfox_hero_bg_aaec3fad.png" alt="Neural Network Background" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="container max-w-7xl mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block mb-4 px-3 py-1 bg-purple-100 rounded-full">
              <span className="text-sm font-semibold text-purple-700">Advanced NLP Research</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Unlocking the Intelligence Behind <span className="text-purple-600">GPT-2</span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              A comprehensive analysis of GPT-2's language generation capabilities, contextual understanding, and performance across diverse domains. Explore the intricacies of transformer-based language models through interactive visualizations and research insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white">
                Explore Analysis <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-slate-300">
                Download Report
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section id="overview" className="py-20 bg-white">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Project Overview</h2>
          <p className="text-lg text-slate-600 mb-12 max-w-2xl">
            This project implements GPT-2 and conducts an in-depth analysis of its capabilities, performance, and limitations across various text generation scenarios.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-slate-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <Brain className="w-8 h-8 text-purple-600 mb-2" />
                <CardTitle>Model Implementation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  GPT-2 loaded via Hugging Face Transformers library with step-by-step demonstration of architecture, parameters, and unique aspects.
                </p>
              </CardContent>
            </Card>

            <Card className="border-slate-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <Zap className="w-8 h-8 text-teal-600 mb-2" />
                <CardTitle>Capability Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Thorough exploration of contextual understanding, text generation quality, and adaptability to diverse domains and prompts.
                </p>
              </CardContent>
            </Card>

            <Card className="border-slate-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <TrendingUp className="w-8 h-8 text-amber-600 mb-2" />
                <CardTitle>Research Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Comprehensive visualization of results, performance metrics, and conclusions about the model's strengths and limitations.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Analysis Section */}
      <section id="analysis" className="py-20 bg-slate-50">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-slate-900 mb-12">Analysis Results</h2>

          <Tabs defaultValue="probability" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-3 mb-8">
              <TabsTrigger value="probability">Token Probability</TabsTrigger>
              <TabsTrigger value="context">Contextual Understanding</TabsTrigger>
              <TabsTrigger value="capabilities">Capabilities</TabsTrigger>
            </TabsList>

            <TabsContent value="probability" className="space-y-6">
              <Card className="border-slate-200">
                <CardHeader>
                  <CardTitle>Next-Token Probability Distribution</CardTitle>
                  <CardDescription>
                    Analysis of the model's confidence in predicting the next token for the prompt: "The future of AI is"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={tokenProbabilityData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="token" stroke="#64748b" />
                      <YAxis stroke="#64748b" />
                      <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "none", borderRadius: "8px", color: "#f1f5f9" }} />
                      <Bar dataKey="probability" fill="#6B46C1" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="context" className="space-y-6">
              <Card className="border-slate-200">
                <CardHeader>
                  <CardTitle>Contextual Understanding Across Domains</CardTitle>
                  <CardDescription>
                    Performance scores (0-100) on contextual understanding for different text types
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={contextualUnderstandingData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="scenario" stroke="#64748b" />
                      <YAxis stroke="#64748b" />
                      <Tooltip contentStyle={{ backgroundColor: "#1e293b", border: "none", borderRadius: "8px", color: "#f1f5f9" }} />
                      <Legend />
                      <Line type="monotone" dataKey="score" stroke="#14B8A6" strokeWidth={3} dot={{ fill: "#14B8A6", r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="capabilities" className="space-y-6">
              <Card className="border-slate-200">
                <CardHeader>
                  <CardTitle>Model Capabilities Overview</CardTitle>
                  <CardDescription>
                    Comprehensive assessment of GPT-2's key capabilities
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={modelCapabilitiesData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, value }) => `${name}: ${value}`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {modelCapabilitiesData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Insights Section */}
      <section id="insights" className="py-20 bg-white">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-slate-900 mb-12">Key Insights & Findings</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-slate-200 bg-gradient-to-br from-purple-50 to-white">
              <CardHeader>
                <CardTitle className="text-purple-700">Strengths</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-slate-700">✓ Excellent narrative and creative text generation</p>
                <p className="text-slate-700">✓ Strong contextual understanding in familiar domains</p>
                <p className="text-slate-700">✓ Coherent multi-sentence outputs with logical flow</p>
                <p className="text-slate-700">✓ Effective at completing technical and domain-specific prompts</p>
              </CardContent>
            </Card>

            <Card className="border-slate-200 bg-gradient-to-br from-teal-50 to-white">
              <CardHeader>
                <CardTitle className="text-teal-700">Limitations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-slate-700">⚠ Limited long-term coherence in extended sequences</p>
                <p className="text-slate-700">⚠ Tendency to produce repetitive patterns</p>
                <p className="text-slate-700">⚠ Struggles with highly specialized or niche domains</p>
                <p className="text-slate-700">⚠ May reflect biases present in training data</p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-slate-200 mt-8 bg-gradient-to-r from-purple-600 to-teal-600 text-white">
            <CardHeader>
              <CardTitle className="text-white">Research Conclusion</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg leading-relaxed">
                GPT-2 demonstrates remarkable capabilities in generating human-like text through sophisticated next-token prediction. While it excels in narrative and creative domains, it faces limitations in maintaining coherence over extended sequences and adapting to highly specialized contexts. This analysis underscores the importance of continued research into model architecture improvements and fine-tuning strategies for domain-specific applications. Future work should focus on addressing bias mitigation, coherence enhancement, and developing more efficient training methodologies.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 bg-slate-50">
        <div className="container max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-6">Get the Full Project</h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            Download the complete ShadowFox LM Analysis project including the Jupyter Notebook, visualizations, and detailed research documentation.
          </p>
          <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white">
            <Download className="mr-2 w-4 h-4" />
            Download ZIP (ShadowFox_LM_Project.zip)
          </Button>
          <p className="text-sm text-slate-500 mt-4">
            Contains: Jupyter Notebook • Analysis Visualizations • Research Notes • CSV Data
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold mb-4">ShadowFox</h3>
              <p className="text-sm">Advanced Language Model Analysis and Research</p>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition">GitHub</a></li>
                <li><a href="#" className="hover:text-white transition">Research Paper</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Learn More</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="https://roadmap.sh/ai-data-scientist" className="hover:text-white transition">AI/Data Science Roadmap</a></li>
                <li><a href="#" className="hover:text-white transition">NLP Fundamentals</a></li>
                <li><a href="#" className="hover:text-white transition">Transformer Architecture</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-center text-sm">
            <p>&copy; 2026 ShadowFox LM Analysis. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
