import { Request, Response } from 'express';
import Lead, { ILead } from '../models/Lead';
import { exportToCSV } from '../utils/csvExport';

export const createLead = async (req: Request, res: Response) => {
  try {
    const lead = new Lead(req.body);
    await lead.save();
    res.status(201).json(lead);
  } catch (error: unknown) {
    res.status(400).json({ message: 'Error creating lead', error });
  }
};

export const getLeads = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;
    const search = req.query.search as string;

    const query: Record<string, unknown> = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const leads = await Lead.find(query).skip(skip).limit(limit).sort({ createdAt: -1 });
    const total = await Lead.countDocuments(query);

    res.json({
      leads,
      total,
      page,
      pages: Math.ceil(total / limit)
    });
  } catch (error: unknown) {
    res.status(500).json({ message: 'Error fetching leads', error });
  }
};

export const updateLead = async (req: Request, res: Response) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    res.json(lead);
  } catch (error: unknown) {
    res.status(400).json({ message: 'Error updating lead', error });
  }
};

export const deleteLead = async (req: Request, res: Response) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }
    res.json({ message: 'Lead deleted successfully' });
  } catch (error: unknown) {
    res.status(500).json({ message: 'Error deleting lead', error });
  }
};

export const exportLeads = async (req: Request, res: Response) => {
  try {
    const leads = await Lead.find().lean();
    const fields = ['name', 'email', 'status', 'source', 'createdAt'];
    const csv = exportToCSV<unknown>(leads, fields);
    res.header('Content-Type', 'text/csv');
    res.attachment('leads.csv');
    res.send(csv);
  } catch (error: unknown) {
    res.status(500).json({ message: 'Error exporting leads', error });
  }
};
