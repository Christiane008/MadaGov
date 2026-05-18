import { useMemo } from 'react';
import { Application } from '../types';
import { FenwickTree } from '../lib/algorithms/fenwick';

export function useApplicationStats(applications: Application[]) {
  const stats = useMemo(() => {
    const fenwick = new FenwickTree(100); // Assuming days 0-99 for simplicity
    const today = new Date();
    const dayIndex = (d: Date) => Math.floor((today.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));

    applications.forEach(app => {
      const idx = dayIndex(new Date(app.submitted_at));
      if (idx >= 0 && idx < 100) fenwick.update(idx, 1);
    });

    const total = applications.length;
    const pending = applications.filter(a => a.status === 'pending').length;
    const underReview = applications.filter(a => a.status === 'under_review').length;
    const approved = applications.filter(a => a.status === 'approved').length;
    const completed = applications.filter(a => a.status === 'completed').length;
    const rejected = applications.filter(a => a.status === 'rejected').length;

    const todayDate = new Date().toDateString();
    const todaySubmitted = applications.filter(a => new Date(a.submitted_at).toDateString() === todayDate).length;

    const byCategory = applications.reduce((acc, app) => {
      const cat = app.service?.category || 'unknown';
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const byStatus = { pending, under_review: underReview, approved, completed, rejected };

    return {
      total,
      pending,
      underReview,
      approved,
      completed,
      rejected,
      todaySubmitted,
      recentSubmissions: fenwick.rangeQuery(Math.max(0, dayIndex(today) - 7), dayIndex(today)),
      byCategory,
      byStatus,
    };
  }, [applications]);

  return stats;
}