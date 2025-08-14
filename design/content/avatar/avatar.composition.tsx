import { ShopOnlineTheme } from '@shop-online/design.shop-online-theme';
import { Avatar } from './avatar.js';

export const BasicAvatar = () => {
  return (
    <ShopOnlineTheme>
      <Avatar 
        src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80" 
        alt="Profile avatar" 
      />
    </ShopOnlineTheme>
  );
};

export const AvatarSizes = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <Avatar 
          src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80" 
          alt="Small avatar" 
          size="small"
        />
        <Avatar 
          src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80" 
          alt="Medium avatar" 
          size="medium"
        />
        <Avatar 
          src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80" 
          alt="Large avatar" 
          size="large"
        />
        <Avatar 
          src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80" 
          alt="XLarge avatar" 
          size="xlarge"
        />
      </div>
    </ShopOnlineTheme>
  );
};

export const AvatarShapes = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ display: 'flex', gap: '16px' }}>
        <Avatar 
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80" 
          alt="Circle avatar" 
          shape="circle"
          size="large"
        />
        <Avatar 
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80" 
          alt="Rounded avatar" 
          shape="rounded"
          size="large"
        />
        <Avatar 
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80" 
          alt="Square avatar" 
          shape="square"
          size="large"
        />
      </div>
    </ShopOnlineTheme>
  );
};

export const InitialsAvatars = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ display: 'flex', gap: '16px' }}>
        <Avatar 
          initials="JD" 
          alt="John Doe" 
          size="large"
        />
        <Avatar 
          initials="TS" 
          alt="Team Sports" 
          size="large"
          shape="rounded"
        />
        <Avatar 
          initials="RN" 
          alt="Runner" 
          size="large"
          shape="square"
        />
      </div>
    </ShopOnlineTheme>
  );
};

export const StatusAvatars = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ display: 'flex', gap: '16px' }}>
        <Avatar 
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80" 
          alt="Online user" 
          size="large"
          status="online"
        />
        <Avatar 
          src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80" 
          alt="Busy user" 
          size="large"
          status="busy"
        />
        <Avatar 
          src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80" 
          alt="Away user" 
          size="large"
          status="away"
        />
        <Avatar 
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80" 
          alt="Offline user" 
          size="large"
          status="offline"
        />
      </div>
    </ShopOnlineTheme>
  );
};

export const AvatarWithBadge = () => {
  return (
    <ShopOnlineTheme>
      <div style={{ display: 'flex', gap: '16px' }}>
        <Avatar 
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400&q=80" 
          alt="Athlete avatar" 
          size="large"
          badge={
            <div style={{ 
              backgroundColor: 'var(--colors-category-running)', 
              color: 'var(--colors-text-inverse)', 
              padding: '2px 6px', 
              borderRadius: 'var(--borders-radius-small)',
              fontSize: '12px',
              fontWeight: 'bold'
            }}>
              PRO
            </div>
          }
        />
      </div>
    </ShopOnlineTheme>
  );
};