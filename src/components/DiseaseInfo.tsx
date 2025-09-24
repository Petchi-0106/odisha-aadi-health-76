import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertTriangle, Thermometer, Droplets, Bug, Zap, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { useHealthNews, useOutbreaks } from "@/hooks/useHealthNews";
import { useState } from "react";

const DiseaseInfo = () => {
  const { data: healthNews, isLoading: newsLoading } = useHealthNews();
  const { data: outbreaks, isLoading: outbreaksLoading } = useOutbreaks();
  const [expandedNews, setExpandedNews] = useState<number | null>(null);

  const diseases = [
    {
      name: "Malaria",
      category: "Vector-borne",
      severity: "High",
      icon: Bug,
      symptoms: ["High fever with chills", "Severe headache", "Muscle aches", "Nausea and vomiting", "Fatigue"],
      prevention: ["Use mosquito nets", "Eliminate stagnant water", "Wear protective clothing", "Take preventive medication"],
      treatment: "Consult healthcare provider immediately for antimalarial medication",
      prevalence: "Common in rural areas during monsoon"
    },
    {
      name: "Dengue",
      category: "Vector-borne", 
      severity: "High",
      icon: Droplets,
      symptoms: ["Sudden high fever", "Severe headache", "Eye pain", "Muscle and joint pain", "Skin rash"],
      prevention: ["Remove standing water", "Use mosquito repellent", "Keep surroundings clean", "Cover water containers"],
      treatment: "Rest, fluids, and paracetamol. Avoid aspirin. Seek immediate medical care.",
      prevalence: "Increasing in urban areas"
    },
    {
      name: "COVID-19",
      category: "Respiratory",
      severity: "Variable",
      icon: Thermometer,
      symptoms: ["Fever or chills", "Cough", "Shortness of breath", "Loss of taste/smell", "Fatigue"],
      prevention: ["Wear masks", "Maintain social distance", "Get vaccinated", "Wash hands frequently"],
      treatment: "Isolate, rest, monitor symptoms. Seek medical care if severe.",
      prevalence: "Ongoing pandemic - follow guidelines"
    }
  ];

  // Combine health news and outbreaks for the news section
  const combinedNews = [
    ...(healthNews || []).map(news => ({
      title: news.title,
      date: new Date(news.created_at).toLocaleDateString(),
      severity: news.priority === 'high' ? "High" : news.priority === 'medium' ? "Medium" : "Low",
      description: news.content,
      category: news.category
    })),
    ...(outbreaks || []).map(outbreak => ({
      title: `${outbreak.disease_name} Outbreak in ${outbreak.district}`,
      date: new Date(outbreak.reported_date).toLocaleDateString(),
      severity: outbreak.severity_level === 'high' ? "High" : "Medium",
      description: `${outbreak.cases_reported || 0} cases reported. Status: ${outbreak.status}. ${outbreak.description || ''}`,
      category: "Disease Outbreak"
    }))
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "High": return "text-health-emergency";
      case "Medium": return "text-health-warning";
      default: return "text-health-secondary";
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "High": return "bg-health-emergency text-white";
      case "Medium": return "bg-health-warning text-white";
      default: return "bg-health-secondary text-white";
    }
  };

  return (
    <section id="disease-info" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Disease Awareness & Information
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay informed about common diseases in Odisha. Get accurate information about 
            symptoms, prevention, and treatment options.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="diseases" className="space-y-8">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="diseases">Disease Information</TabsTrigger>
              <TabsTrigger value="news">Health Alerts & News</TabsTrigger>
            </TabsList>

            <TabsContent value="diseases" className="space-y-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {diseases.map((disease, index) => (
                  <Card key={index} className="group hover:shadow-lg transition-all duration-300">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <div className={`w-10 h-10 rounded-lg bg-current/10 flex items-center justify-center ${getSeverityColor(disease.severity)}`}>
                          <disease.icon className={`w-5 h-5 ${getSeverityColor(disease.severity)}`} />
                        </div>
                        <Badge className={getSeverityBadge(disease.severity)}>
                          {disease.severity} Risk
                        </Badge>
                      </div>
                      <CardTitle className="text-xl">{disease.name}</CardTitle>
                      <CardDescription>{disease.category} • {disease.prevalence}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-sm mb-2 text-health-emergency">Symptoms:</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          {disease.symptoms.slice(0, 3).map((symptom, i) => (
                            <li key={i} className="flex items-start">
                              <span className="mr-2">•</span>
                              {symptom}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-sm mb-2 text-health-secondary">Prevention:</h4>
                        <ul className="text-sm text-muted-foreground space-y-1">
                          {disease.prevention.slice(0, 2).map((tip, i) => (
                            <li key={i} className="flex items-start">
                              <span className="mr-2">•</span>
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" className="w-full">
                            View Complete Information
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                              <disease.icon className={`w-6 h-6 ${getSeverityColor(disease.severity)}`} />
                              {disease.name}
                              <Badge className={getSeverityBadge(disease.severity)}>
                                {disease.severity} Risk
                              </Badge>
                            </DialogTitle>
                            <DialogDescription>
                              {disease.category} • {disease.prevalence}
                            </DialogDescription>
                          </DialogHeader>
                          
                          <div className="space-y-6 pt-4">
                            <div>
                              <h4 className="font-semibold text-lg mb-3 text-health-emergency flex items-center gap-2">
                                <AlertTriangle className="w-5 h-5" />
                                Symptoms
                              </h4>
                              <ul className="space-y-2">
                                {disease.symptoms.map((symptom, i) => (
                                  <li key={i} className="flex items-start">
                                    <span className="mr-3 mt-1 w-1.5 h-1.5 bg-health-emergency rounded-full"></span>
                                    <span className="text-muted-foreground">{symptom}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            
                            <div>
                              <h4 className="font-semibold text-lg mb-3 text-health-secondary flex items-center gap-2">
                                <Zap className="w-5 h-5" />
                                Prevention
                              </h4>
                              <ul className="space-y-2">
                                {disease.prevention.map((tip, i) => (
                                  <li key={i} className="flex items-start">
                                    <span className="mr-3 mt-1 w-1.5 h-1.5 bg-health-secondary rounded-full"></span>
                                    <span className="text-muted-foreground">{tip}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4 className="font-semibold text-lg mb-3 text-health-primary">
                                Treatment
                              </h4>
                              <p className="text-muted-foreground bg-muted/50 p-4 rounded-lg">
                                {disease.treatment}
                              </p>
                            </div>

                            <div className="bg-health-emergency/10 p-4 rounded-lg border border-health-emergency/20">
                              <p className="text-sm font-medium text-health-emergency">
                                ⚠️ Important: This information is for educational purposes only. 
                                Always consult a healthcare professional for proper diagnosis and treatment.
                              </p>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="news" className="space-y-6">
              <div className="grid gap-4">
                {newsLoading || outbreaksLoading ? (
                  <div className="text-center py-8">Loading health news...</div>
                ) : combinedNews.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">No health news available.</div>
                ) : (
                  combinedNews.map((news, index) => (
                    <Card key={index} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <AlertTriangle className={`w-5 h-5 ${getSeverityColor(news.severity)}`} />
                              <Badge variant="outline" className={getSeverityColor(news.severity)}>
                                {news.severity} Priority
                              </Badge>
                              <span className="text-sm text-muted-foreground">{news.date}</span>
                              {news.category && (
                                <Badge variant="secondary" className="text-xs">
                                  {news.category}
                                </Badge>
                              )}
                            </div>
                            <h3 className="text-lg font-semibold mb-2">{news.title}</h3>
                            <p className="text-muted-foreground">
                              {expandedNews === index ? 
                                news.description : 
                                `${news.description.slice(0, 150)}${news.description.length > 150 ? '...' : ''}`
                              }
                            </p>
                            {expandedNews === index && (
                              <div className="mt-4 p-4 bg-muted/30 rounded-lg">
                                <p className="text-sm text-muted-foreground">
                                  For more detailed information and updates, contact your local health authorities 
                                  or visit the nearest healthcare facility.
                                </p>
                                <div className="mt-3 text-sm">
                                  <span className="font-semibold">Emergency Contact: </span>
                                  <a href="tel:108" className="text-health-emergency hover:underline">108</a>
                                </div>
                              </div>
                            )}
                          </div>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => setExpandedNews(expandedNews === index ? null : index)}
                            className="flex items-center gap-1"
                          >
                            {expandedNews === index ? (
                              <>
                                Show Less
                                <ChevronUp className="w-4 h-4" />
                              </>
                            ) : (
                              <>
                                Read More
                                <ChevronDown className="w-4 h-4" />
                              </>
                            )}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>

              <Card className="bg-gradient-to-r from-health-primary/10 to-health-secondary/10 border-health-primary/20">
                <CardContent className="p-6 text-center">
                  <Zap className="w-8 h-8 text-health-primary mx-auto mb-3" />
                  <h3 className="text-lg font-semibold mb-2">Real-time Health Alerts</h3>
                  <p className="text-muted-foreground mb-4">
                    Get instant notifications about disease outbreaks, health advisories, and vaccination drives in your area.
                  </p>
                  <Button variant="health">Enable Notifications</Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default DiseaseInfo;