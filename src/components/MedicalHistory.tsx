import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Calendar, Heart, FileText, Plus, Stethoscope, AlertTriangle, CheckCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface MedicalRecord {
  id: string;
  date: string;
  type: 'checkup' | 'vaccination' | 'illness' | 'medication' | 'allergy';
  title: string;
  description: string;
  doctor?: string;
  hospital?: string;
  priority: 'low' | 'medium' | 'high';
}

const MedicalHistory = () => {
  const [records, setRecords] = useState<MedicalRecord[]>([
    {
      id: '1',
      date: '2024-01-15',
      type: 'vaccination',
      title: 'COVID-19 Booster',
      description: 'Received COVID-19 booster vaccination at community health center',
      hospital: 'Primary Health Center, Bhubaneswar',
      priority: 'medium'
    },
    {
      id: '2', 
      date: '2024-02-28',
      type: 'checkup',
      title: 'Annual Health Checkup',
      description: 'Routine health screening - BP: 120/80, Weight: 65kg, All vitals normal',
      doctor: 'Dr. Priya Sharma',
      hospital: 'District Hospital, Cuttack',
      priority: 'low'
    },
    {
      id: '3',
      date: '2024-03-10',
      type: 'allergy',
      title: 'Penicillin Allergy',
      description: 'Discovered allergic reaction to penicillin - mild skin rash',
      doctor: 'Dr. Rajesh Kumar',
      priority: 'high'
    }
  ]);

  const [isAddingRecord, setIsAddingRecord] = useState(false);
  const [newRecord, setNewRecord] = useState<Partial<MedicalRecord>>({
    type: 'checkup',
    priority: 'low'
  });
  const { toast } = useToast();

  const handleAddRecord = () => {
    if (!newRecord.title || !newRecord.description || !newRecord.date) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    const record: MedicalRecord = {
      id: Date.now().toString(),
      date: newRecord.date!,
      type: newRecord.type as MedicalRecord['type'],
      title: newRecord.title!,
      description: newRecord.description!,
      doctor: newRecord.doctor,
      hospital: newRecord.hospital,
      priority: newRecord.priority as MedicalRecord['priority']
    };

    setRecords(prev => [record, ...prev]);
    setNewRecord({ type: 'checkup', priority: 'low' });
    setIsAddingRecord(false);

    toast({
      title: "Record Added",
      description: "Medical record has been saved successfully",
    });
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'vaccination': return <Stethoscope className="w-4 h-4" />;
      case 'checkup': return <Heart className="w-4 h-4" />;
      case 'illness': return <AlertTriangle className="w-4 h-4" />;
      case 'medication': return <FileText className="w-4 h-4" />;
      case 'allergy': return <AlertTriangle className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'vaccination': return 'bg-health-secondary text-white';
      case 'checkup': return 'bg-health-primary text-white';
      case 'illness': return 'bg-health-warning text-white';
      case 'medication': return 'bg-health-accent text-white';
      case 'allergy': return 'bg-health-emergency text-white';
      default: return 'bg-muted text-foreground';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-health-emergency';
      case 'medium': return 'text-health-warning';
      default: return 'text-health-secondary';
    }
  };

  return (
    <section id="medical-history" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Personal Medical History
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Keep track of your medical records, vaccinations, and health milestones. 
            This helps our AI provide better personalized health recommendations.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Add Record Button */}
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-semibold">Your Medical Records</h3>
            <Dialog open={isAddingRecord} onOpenChange={setIsAddingRecord}>
              <DialogTrigger asChild>
                <Button variant="health" className="flex items-center space-x-2">
                  <Plus className="w-4 h-4" />
                  <span>Add Record</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                  <DialogTitle>Add Medical Record</DialogTitle>
                  <DialogDescription>
                    Record your medical information for better health tracking and AI recommendations.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="date">Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={newRecord.date || ''}
                        onChange={(e) => setNewRecord(prev => ({ ...prev, date: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="type">Type</Label>
                      <Select 
                        value={newRecord.type} 
                        onValueChange={(value) => setNewRecord(prev => ({ ...prev, type: value as MedicalRecord['type'] }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="checkup">Health Checkup</SelectItem>
                          <SelectItem value="vaccination">Vaccination</SelectItem>
                          <SelectItem value="illness">Illness/Disease</SelectItem>
                          <SelectItem value="medication">Medication</SelectItem>
                          <SelectItem value="allergy">Allergy</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      placeholder="e.g., Annual Health Checkup"
                      value={newRecord.title || ''}
                      onChange={(e) => setNewRecord(prev => ({ ...prev, title: e.target.value }))}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe the medical event, symptoms, treatment, etc."
                      value={newRecord.description || ''}
                      onChange={(e) => setNewRecord(prev => ({ ...prev, description: e.target.value }))}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="doctor">Doctor (Optional)</Label>
                      <Input
                        id="doctor"
                        placeholder="Dr. Name"
                        value={newRecord.doctor || ''}
                        onChange={(e) => setNewRecord(prev => ({ ...prev, doctor: e.target.value }))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="priority">Priority</Label>
                      <Select 
                        value={newRecord.priority} 
                        onValueChange={(value) => setNewRecord(prev => ({ ...prev, priority: value as MedicalRecord['priority'] }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="hospital">Hospital/Clinic (Optional)</Label>
                    <Input
                      id="hospital"
                      placeholder="Hospital or clinic name"
                      value={newRecord.hospital || ''}
                      onChange={(e) => setNewRecord(prev => ({ ...prev, hospital: e.target.value }))}
                    />
                  </div>
                  
                  <div className="flex justify-end space-x-2 pt-4">
                    <Button variant="outline" onClick={() => setIsAddingRecord(false)}>
                      Cancel
                    </Button>
                    <Button variant="health" onClick={handleAddRecord}>
                      Add Record
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Medical Records */}
          <div className="space-y-4">
            {records.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No Medical Records</h3>
                  <p className="text-muted-foreground">
                    Start tracking your health journey by adding your first medical record.
                  </p>
                </CardContent>
              </Card>
            ) : (
              records.map((record) => (
                <Card key={record.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <Badge className={getTypeColor(record.type)}>
                            <span className="mr-2">{getTypeIcon(record.type)}</span>
                            {record.type.charAt(0).toUpperCase() + record.type.slice(1)}
                          </Badge>
                          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(record.date).toLocaleDateString()}</span>
                          </div>
                          <span className={`text-sm font-medium ${getPriorityColor(record.priority)}`}>
                            {record.priority.toUpperCase()} Priority
                          </span>
                        </div>
                        
                        <h3 className="text-lg font-semibold mb-2">{record.title}</h3>
                        <p className="text-muted-foreground mb-3">{record.description}</p>
                        
                        {(record.doctor || record.hospital) && (
                          <div className="text-sm text-muted-foreground space-y-1">
                            {record.doctor && (
                              <p>👨‍⚕️ Doctor: {record.doctor}</p>
                            )}
                            {record.hospital && (
                              <p>🏥 Hospital: {record.hospital}</p>
                            )}
                          </div>
                        )}
                      </div>
                      
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Health Insights */}
          <Card className="mt-8 bg-gradient-to-r from-health-primary/10 to-health-secondary/10 border-health-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-4">
                <CheckCircle className="w-6 h-6 text-health-primary" />
                <h3 className="text-lg font-semibold">Health Insights</h3>
              </div>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="font-medium text-health-primary">Total Records</p>
                  <p className="text-2xl font-bold">{records.length}</p>
                </div>
                <div>
                  <p className="font-medium text-health-secondary">Last Checkup</p>
                  <p className="text-sm text-muted-foreground">
                    {records.find(r => r.type === 'checkup')?.date || 'Not recorded'}
                  </p>
                </div>
                <div>
                  <p className="font-medium text-health-warning">High Priority</p>
                  <p className="text-2xl font-bold text-health-emergency">
                    {records.filter(r => r.priority === 'high').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default MedicalHistory;