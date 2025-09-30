"use client";

import React, { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Eye, Edit, Trash, MoreHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

interface PartnerApplication {
  id: string;
  partner_type: string;
  company_name: string;
  contact_person: string;
  email: string;
  phone_number: string;
  website_url: string | null;
  proposal_description: string;
  specific_interest: string | null;
  status: 'pending' | 'reviewed' | 'approved' | 'rejected';
  created_at: string;
}

const ITEMS_PER_PAGE = 10;

export default function AdminApplicationsPage() {
  const [applications, setApplications] = useState<PartnerApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState<PartnerApplication | null>(null);
  const [editStatus, setEditStatus] = useState<PartnerApplication['status']>('pending');

  const fetchApplications = useCallback(async () => {
    setLoading(true);
    setError(null);
    let query = supabase.from('partner_applications').select('*').order('created_at', { ascending: false });

    if (filterStatus !== 'all') {
      query = query.eq('status', filterStatus);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching applications:', error);
      setError('Failed to load applications.');
      toast.error('Failed to load applications.');
    } else {
      setApplications(data as PartnerApplication[]);
    }
    setLoading(false);
  }, [filterStatus]);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  const handleViewDetails = (application: PartnerApplication) => {
    setSelectedApplication(application);
    setIsViewModalOpen(true);
  };

  const handleEditApplication = (application: PartnerApplication) => {
    setSelectedApplication(application);
    setEditStatus(application.status);
    setIsEditModalOpen(true);
  };

  const handleUpdateStatus = async () => {
    if (!selectedApplication) return;

    setLoading(true);
    const { error } = await supabase
      .from('partner_applications')
      .update({ status: editStatus })
      .eq('id', selectedApplication.id);

    if (error) {
      console.error('Error updating application status:', error);
      toast.error('Failed to update application status.');
    } else {
      toast.success('Application status updated successfully!');
      fetchApplications(); // Re-fetch to update the list
      setIsEditModalOpen(false);
    }
    setLoading(false);
  };

  const handleDeleteApplication = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this application? This action cannot be undone.')) {
      return;
    }

    setLoading(true);
    const { error } = await supabase
      .from('partner_applications')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting application:', error);
      toast.error('Failed to delete application.');
    } else {
      toast.success('Application deleted successfully!');
      fetchApplications(); // Re-fetch to update the list
    }
    setLoading(false);
  };

  const filteredApplications = applications.filter(app =>
    filterStatus === 'all' ? true : app.status === filterStatus
  );

  const totalPages = Math.ceil(filteredApplications.length / ITEMS_PER_PAGE);
  const paginatedApplications = filteredApplications.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const getStatusBadgeVariant = (status: PartnerApplication['status']) => {
    switch (status) {
      case 'pending': return 'secondary';
      case 'reviewed': return 'default';
      case 'approved': return 'default'; // You might want a 'success' variant if available
      case 'rejected': return 'destructive';
      default: return 'secondary';
    }
  };

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold text-fairgo-neon mb-6">Partnership Applications</h1>

      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <div className="flex items-center space-x-2">
          <Label htmlFor="status-filter" className="text-gray-300">Filter by Status:</Label>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger id="status-filter" className="w-[180px] bg-fairgo-dark-background border-fairgo-blue/30 text-white">
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent className="bg-fairgo-dark-background border-fairgo-blue/30 text-white">
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="reviewed">Reviewed</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button
          onClick={fetchApplications}
          disabled={loading}
          className={cn(
            "bg-fairgo-blue hover:bg-fairgo-neon text-white rounded-full px-6 py-2 text-md font-semibold",
            "shadow-lg shadow-fairgo-blue/40 hover:shadow-fairgo-neon/60",
            "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press",
            loading && "opacity-50 cursor-not-allowed"
          )}
        >
          {loading ? 'Refreshing...' : 'Refresh Applications'}
        </Button>
      </div>

      {loading && <p className="text-gray-400">Loading applications...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && !error && applications.length === 0 && (
        <p className="text-gray-400">No partnership applications found.</p>
      )}

      {!loading && !error && applications.length > 0 && (
        <>
          <div className="rounded-md border border-fairgo-blue/20 shadow-lg overflow-hidden">
            <Table>
              <TableHeader className="bg-fairgo-blue/20">
                <TableRow>
                  <TableHead className="text-fairgo-neon">Company Name</TableHead>
                  <TableHead className="text-fairgo-neon">Contact Person</TableHead>
                  <TableHead className="text-fairgo-neon">Email</TableHead>
                  <TableHead className="text-fairgo-neon">Type</TableHead>
                  <TableHead className="text-fairgo-neon">Status</TableHead>
                  <TableHead className="text-right text-fairgo-neon">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedApplications.map((app) => (
                  <TableRow key={app.id} className="border-fairgo-blue/10 hover:bg-fairgo-dark-background/50">
                    <TableCell className="font-medium text-gray-200">{app.company_name}</TableCell>
                    <TableCell className="text-gray-300">{app.contact_person}</TableCell>
                    <TableCell className="text-gray-300">{app.email}</TableCell>
                    <TableCell className="text-gray-300 capitalize">{app.partner_type}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(app.status)} className={cn(
                        app.status === 'pending' && 'bg-yellow-600/20 text-yellow-300 border-yellow-600',
                        app.status === 'reviewed' && 'bg-blue-600/20 text-blue-300 border-blue-600',
                        app.status === 'approved' && 'bg-green-600/20 text-green-300 border-green-600',
                        app.status === 'rejected' && 'bg-red-600/20 text-red-300 border-red-600',
                      )}>
                        {app.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0 text-gray-400 hover:text-fairgo-neon">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-fairgo-dark-background border-fairgo-blue/30 text-white">
                          <DropdownMenuItem onClick={() => handleViewDetails(app)} className="hover:bg-fairgo-blue/20 cursor-pointer">
                            <Eye className="mr-2 h-4 w-4" /> View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditApplication(app)} className="hover:bg-fairgo-blue/20 cursor-pointer">
                            <Edit className="mr-2 h-4 w-4" /> Edit Status
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleDeleteApplication(app.id)} className="text-red-400 hover:bg-red-900/20 hover:text-red-300 cursor-pointer">
                            <Trash className="mr-2 h-4 w-4" /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center space-x-4 mt-8">
              <Button
                variant="outline"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1 || loading}
                className="bg-fairgo-dark-background border-fairgo-blue/30 text-fairgo-blue hover:bg-fairgo-blue/10 hover:text-fairgo-neon"
              >
                <ChevronLeft className="h-4 w-4 mr-2" /> Previous
              </Button>
              <span className="text-gray-300">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages || loading}
                className="bg-fairgo-dark-background border-fairgo-blue/30 text-fairgo-blue hover:bg-fairgo-blue/10 hover:text-fairgo-neon"
              >
                Next <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          )}
        </>
      )}

      {/* View Details Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="sm:max-w-[600px] bg-fairgo-dark-background text-white border-fairgo-blue/20 rounded-3xl shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]">
          <DialogHeader>
            <DialogTitle className="text-fairgo-neon text-2xl font-bold">Application Details</DialogTitle>
            <DialogDescription className="text-gray-400">
              Full details of the partnership application.
            </DialogDescription>
          </DialogHeader>
          {selectedApplication && (
            <div className="grid gap-4 py-4 text-gray-300">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right font-semibold">Company Name:</Label>
                <span className="col-span-3">{selectedApplication.company_name}</span>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right font-semibold">Contact Person:</Label>
                <span className="col-span-3">{selectedApplication.contact_person}</span>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right font-semibold">Email:</Label>
                <span className="col-span-3">{selectedApplication.email}</span>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right font-semibold">Phone:</Label>
                <span className="col-span-3">{selectedApplication.phone_number}</span>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right font-semibold">Website:</Label>
                <span className="col-span-3">{selectedApplication.website_url || 'N/A'}</span>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right font-semibold">Partner Type:</Label>
                <span className="col-span-3 capitalize">{selectedApplication.partner_type}</span>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right font-semibold">Status:</Label>
                <span className="col-span-3">
                  <Badge variant={getStatusBadgeVariant(selectedApplication.status)} className={cn(
                    selectedApplication.status === 'pending' && 'bg-yellow-600/20 text-yellow-300 border-yellow-600',
                    selectedApplication.status === 'reviewed' && 'bg-blue-600/20 text-blue-300 border-blue-600',
                    selectedApplication.status === 'approved' && 'bg-green-600/20 text-green-300 border-green-600',
                    selectedApplication.status === 'rejected' && 'bg-red-600/20 text-red-300 border-red-600',
                  )}>
                    {selectedApplication.status}
                  </Badge>
                </span>
              </div>
              <div className="grid grid-cols-4 items-start gap-4">
                <Label className="text-right font-semibold">Proposal:</Label>
                <Textarea readOnly value={selectedApplication.proposal_description} className="col-span-3 h-auto min-h-[100px] bg-fairgo-dark-background border-fairgo-blue/30 text-white" />
              </div>
              {selectedApplication.specific_interest && (
                <div className="grid grid-cols-4 items-start gap-4">
                  <Label className="text-right font-semibold">Specific Interest:</Label>
                  <Textarea readOnly value={selectedApplication.specific_interest} className="col-span-3 h-auto min-h-[80px] bg-fairgo-dark-background border-fairgo-blue/30 text-white" />
                </div>
              )}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right font-semibold">Submitted On:</Label>
                <span className="col-span-3">{new Date(selectedApplication.created_at).toLocaleString()}</span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Status Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="sm:max-w-[425px] bg-fairgo-dark-background text-white border-fairgo-blue/20 rounded-3xl shadow-[8px_8px_16px_rgba(0,0,0,0.4),-8px_-8px_16px_rgba(255,255,255,0.05)]">
          <DialogHeader>
            <DialogTitle className="text-fairgo-neon text-2xl font-bold">Edit Application Status</DialogTitle>
            <DialogDescription className="text-gray-400">
              Update the status for {selectedApplication?.company_name}.
            </DialogDescription>
          </DialogHeader>
          {selectedApplication && (
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-status" className="text-gray-300">Status</Label>
                <Select value={editStatus} onValueChange={(value: PartnerApplication['status']) => setEditStatus(value)}>
                  <SelectTrigger id="edit-status" className="w-full bg-fairgo-dark-background border-fairgo-blue/30 text-white">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent className="bg-fairgo-dark-background border-fairgo-blue/30 text-white">
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="reviewed">Reviewed</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={handleUpdateStatus}
                disabled={loading}
                className={cn(
                  "w-full rounded-full px-8 py-3 text-lg font-semibold",
                  "bg-fairgo-neon hover:bg-fairgo-blue text-fairgo-dark-background shadow-lg shadow-fairgo-neon/40 hover:shadow-fairgo-blue/60",
                  "transition-all duration-300 ease-in-out transform active:scale-95 active:animate-neo-press",
                  loading && "opacity-50 cursor-not-allowed"
                )}
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}