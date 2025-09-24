import { useParams } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import MetricTile from './MetricTile';
import { campaignColors } from '../utils/campaignColors';
import DashboardSkeleton from './DashboardSkeleton';
import PropTypes from 'prop-types';

Dashboard.propTypes = {
  disablePolling: PropTypes.bool,
};

function Dashboard({ disablePolling = false }) {
  const { cid, cname } = useParams();
  const [metrics, setMetrics] = useState([]);
  const [iteration, setIteration] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const intervalRef = useRef();

  useEffect(() => {
    // Poll metrics
    let num = 0;
    setLoading(true);
    setError('');

    const fetchMetrics = async (n) => {
      try {
        if (import.meta.env.DEV) {
          await new Promise((resolve) => setTimeout(resolve, 200)); // Simulate network delay in dev
        }
        const res = await fetch(`/api/campaigns/${cid}?number=${n}`);
        if (!res.ok) throw new Error('Failed to fetch metrics');
        const data = await res.json();
        setMetrics((prev) => [...prev, data]);
        setIteration(n);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics(num);
    if (!disablePolling) {
      intervalRef.current = setInterval(() => {
        num += 1;
        fetchMetrics(num);
      }, 5000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [cid, disablePolling]);

  if (loading) return <DashboardSkeleton />;
  if (error) return <div className='error'>{error}</div>;

  const totalImpressions = metrics.reduce(
    (sum, m) => sum + (m.impressions || 0),
    0
  );
  const totalClicks = metrics.reduce((sum, m) => sum + (m.clicks || 0), 0);
  const totalUsers = metrics.reduce((sum, m) => sum + (m.users || 0), 0);
  const totalCTR = totalImpressions
    ? ((totalClicks / totalImpressions) * 100).toFixed(2)
    : '0.00';
  const recent = metrics[metrics.length - 1] || {};

  const tiles = [
    { label: 'Total Impressions', value: totalImpressions },
    { label: 'Total Clicks', value: totalClicks },
    { label: 'Total CTR (%)', value: totalCTR },
    { label: 'Total Users', value: totalUsers },
    { label: 'Current Number', value: iteration },
    { label: 'Most Recent Impressions', value: recent.impressions ?? '-' },
    { label: 'Most Recent Clicks', value: recent.clicks ?? '-' },
    {
      label: 'Most Recent CTR (%)',
      value: recent.impressions
        ? ((recent.clicks / recent.impressions) * 100).toFixed(2)
        : '-',
    },
    { label: 'Most Recent Users', value: recent.users ?? '-' },
  ];

  // Get colors for current campaign
  const colors = campaignColors[cname] || campaignColors.Default;

  return (
    <main aria-labelledby='dashboard-title' className='container'>
      <h2 id='dashboard-title'>Dashboard for {cname} Campaign</h2>
      <div className='tiles' role='region' aria-label='Campaign metrics'>
        {tiles.map((tile, idx) => (
          <MetricTile
            key={idx}
            label={tile.label}
            value={tile.value}
            bgColor={colors.bg}
            labelColor={colors.label}
            aria-label={`${tile.label}: ${tile.value}`}
          />
        ))}
      </div>
    </main>
  );
}

export default Dashboard;
