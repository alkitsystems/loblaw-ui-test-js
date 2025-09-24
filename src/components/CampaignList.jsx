import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { campaignColors } from '../utils/campaignColors';
import CampaignListSkeleton from './CampaignListSkeleton';

function CampaignList() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCampaigns = async () => {
      try {
        if (import.meta.env.DEV) {
          await new Promise((resolve) => setTimeout(resolve, 200)); // Simulate network delay in dev
        }
        const res = await fetch('/api/campaigns');
        if (!res.ok) throw new Error('Failed to fetch campaigns');
        const data = await res.json();
        setCampaigns(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCampaigns();
  }, []);

  if (loading) return <CampaignListSkeleton />;
  if (error) return <div className='error'>{error}</div>;

  return (
    <section aria-labelledby='campaigns-heading' className='container'>
      <h2 id='campaigns-heading'>Campaigns</h2>
      <ul className='campaign-list'>
        {campaigns.map((c) => {
          const colors = campaignColors[c.name] || campaignColors.Default;
          return (
            <li key={c.id} className='campaign-item'>
              <button
                style={{
                  background: colors.bg,
                  color: colors.label,
                  width: '200px',
                  height: '80px',
                  fontWeight: 'bold',
                  fontSize: '1em',
                  borderRadius: '4px',
                  border: 'none',
                  margin: '0.5em',
                  cursor: 'pointer',
                  transition: 'background 0.2s',
                }}
                onClick={() => navigate(`/dashboard/${c.id}/${c.name}`)}
                aria-label={`View dashboard for ${c.name}`}
              >
                {c.id}: {c.name}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default CampaignList;
