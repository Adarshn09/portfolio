import React, { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Award, Plus, Trash2, Calendar, Building, ExternalLink } from 'lucide-react';
import { mockCertificates } from '../data/mock';
import { toast } from '../hooks/use-toast';

const Certifications = () => {
  const [certificates, setCertificates] = useState([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    issuer: '',
    date: '',
    description: '',
    link: ''
  });

  // Load certificates from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('certificates');
    if (stored) {
      setCertificates(JSON.parse(stored));
    } else {
      setCertificates(mockCertificates);
      localStorage.setItem('certificates', JSON.stringify(mockCertificates));
    }
  }, []);

  // Save to localStorage whenever certificates change
  useEffect(() => {
    if (certificates.length > 0) {
      localStorage.setItem('certificates', JSON.stringify(certificates));
    }
  }, [certificates]);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleAddCertificate = () => {
    if (!formData.name || !formData.issuer || !formData.date) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const newCertificate = {
      id: `cert-${Date.now()}`,
      ...formData
    };

    setCertificates([...certificates, newCertificate]);
    setFormData({ name: '', issuer: '', date: '', description: '', link: '' });
    setIsDialogOpen(false);
    
    toast({
      title: "Certificate Added",
      description: "Your certificate has been successfully added.",
    });
  };

  const handleDeleteCertificate = (id) => {
    setCertificates(certificates.filter(cert => cert.id !== id));
    toast({
      title: "Certificate Removed",
      description: "The certificate has been deleted.",
    });
  };

  return (
    <section id="certifications" className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Certifications & <span className="text-blue-400">Achievements</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-4"></div>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              Professional certifications and achievements that validate my skills and knowledge
            </p>
            
            {/* Add Certificate Button */}
            <Button 
              onClick={() => setIsDialogOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Certificate
            </Button>
          </div>

          {/* Certificates Grid */}
          {certificates.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificates.map((cert) => (
                <Card 
                  key={cert.id} 
                  className="bg-slate-900/50 border-slate-800 p-6 backdrop-blur-sm hover:border-blue-500/30 transition-all duration-300 group relative"
                >
                  {/* Delete Button */}
                  <button
                    onClick={() => handleDeleteCertificate(cert.id)}
                    className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <div className="w-8 h-8 rounded-full bg-red-500/20 hover:bg-red-500/30 flex items-center justify-center text-red-400">
                      <Trash2 className="w-4 h-4" />
                    </div>
                  </button>

                  {/* Certificate Icon */}
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mb-4">
                    <Award className="w-8 h-8 text-blue-400" />
                  </div>

                  {/* Certificate Details */}
                  <h3 className="text-lg font-bold text-white mb-2 pr-8">{cert.name}</h3>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-gray-400">
                      <Building className="w-4 h-4 mr-2 text-blue-400" />
                      {cert.issuer}
                    </div>
                    <div className="flex items-center text-sm text-gray-400">
                      <Calendar className="w-4 h-4 mr-2 text-cyan-400" />
                      {new Date(cert.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}
                    </div>
                  </div>

                  {cert.description && (
                    <p className="text-gray-500 text-sm mb-4">{cert.description}</p>
                  )}

                  {/* View Certificate Link */}
                  {cert.link && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full border-blue-500/30 text-blue-400 hover:bg-blue-500/10"
                      onClick={() => window.open(cert.link, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      View Certificate
                    </Button>
                  )}
                </Card>
              ))}
            </div>
          ) : (
            <Card className="bg-slate-900/50 border-slate-800 p-12 text-center">
              <Award className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-400 mb-2">No Certificates Yet</h3>
              <p className="text-gray-500 mb-6">Start adding your certifications to showcase your achievements</p>
              <Button 
                onClick={() => setIsDialogOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="w-5 h-5 mr-2" />
                Add Your First Certificate
              </Button>
            </Card>
          )}
        </div>
      </div>

      {/* Add Certificate Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white">
          <DialogHeader>
            <DialogTitle>Add New Certificate</DialogTitle>
            <DialogDescription className="text-gray-400">
              Fill in the details of your certification or achievement
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Certificate Name *</Label>
              <Input
                id="name"
                name="name"
                placeholder="e.g., AWS Certified Developer"
                value={formData.name}
                onChange={handleInputChange}
                className="bg-slate-800 border-slate-700 text-white"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="issuer">Issuing Organization *</Label>
              <Input
                id="issuer"
                name="issuer"
                placeholder="e.g., Amazon Web Services"
                value={formData.issuer}
                onChange={handleInputChange}
                className="bg-slate-800 border-slate-700 text-white"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="date">Issue Date *</Label>
              <Input
                id="date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleInputChange}
                className="bg-slate-800 border-slate-700 text-white"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Brief description of the certification..."
                value={formData.description}
                onChange={handleInputChange}
                className="bg-slate-800 border-slate-700 text-white min-h-[80px]"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="link">Certificate Link (Optional)</Label>
              <Input
                id="link"
                name="link"
                type="url"
                placeholder="https://example.com/certificate/123"
                value={formData.link}
                onChange={handleInputChange}
                className="bg-slate-800 border-slate-700 text-white"
              />
              <p className="text-xs text-gray-500">Add a link to view or verify the certificate online</p>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDialogOpen(false)}
              className="border-slate-700 text-gray-400 hover:bg-slate-800"
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddCertificate}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Add Certificate
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Certifications;
