// lib/org-config.ts
// Organization-specific configuration
// Customize this file per organization after deployment

export interface OrgConfig {
  name: string;
  displayName: string;
  backendUrl: string;
  tenantId: string;
  theme: {
    primaryColor: string;
    secondaryColor: string;
    logoUrl?: string;
  };
  features: {
    enableFullscreen: boolean;
    enableLeftSidebar: boolean;
    enableRightSidebar: boolean;
    enableBottomPanel: boolean;
    enableMobile: boolean;
    enableWidget: boolean;
    enableElectron: boolean;
  };
}

// =============================================================================
// ORGANIZATION CONFIGURATIONS
// =============================================================================

const orgConfigs: Record<string, OrgConfig> = {
  // AuruaLily (Primary)
  auruaLily: {
    name: 'auruaLily',
    displayName: 'AuruaLily',
    backendUrl: process.env.NEXT_PUBLIC_LILY_API_URL || 'http://localhost:3020',
    tenantId: process.env.NEXT_PUBLIC_TENANT_ID || 'lily_development',
    theme: {
      primaryColor: '#9333ea',   // Purple
      secondaryColor: '#ec4899', // Pink
      logoUrl: '/logo.png',
    },
    features: {
      enableFullscreen: true,
      enableLeftSidebar: true,
      enableRightSidebar: true,
      enableBottomPanel: true,
      enableMobile: true,
      enableWidget: true,
      enableElectron: true,
    },
  },

  // Add more organizations here:
  /*
  yourOrgName: {
    name: 'yourOrgName',
    displayName: 'Your Organization',
    backendUrl: 'https://lily-api.yourorg.com',
    tenantId: 'your_org_tenant',
    theme: {
      primaryColor: '#3b82f6',   // Blue
      secondaryColor: '#8b5cf6', // Purple
      logoUrl: '/org-logo.png',
    },
    features: {
      enableFullscreen: true,
      enableLeftSidebar: true,
      enableRightSidebar: true,
      enableBottomPanel: false,  // Disable bottom panel for this org
      enableMobile: true,
      enableWidget: true,
      enableElectron: false,     // Not ready yet
    },
  },
  */
};

// =============================================================================
// CURRENT ORGANIZATION
// =============================================================================

// Auto-detect organization from environment or default to auruaLily
const currentOrgName = process.env.NEXT_PUBLIC_ORG_NAME || 'auruaLily';

export const currentOrg: OrgConfig = 
  orgConfigs[currentOrgName] || orgConfigs.auruaLily;

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Get configuration for a specific organization
 */
export function getOrgConfig(orgName: string): OrgConfig {
  return orgConfigs[orgName] || orgConfigs.auruaLily;
}

/**
 * Check if a feature is enabled for current organization
 */
export function isFeatureEnabled(feature: keyof OrgConfig['features']): boolean {
  return currentOrg.features[feature] ?? true;
}

/**
 * Get backend URL for current organization
 */
export function getBackendUrl(): string {
  return currentOrg.backendUrl;
}

/**
 * Get tenant ID for current organization
 */
export function getTenantId(): string {
  return currentOrg.tenantId;
}

/**
 * Get theme colors for current organization
 */
export function getTheme() {
  return currentOrg.theme;
}

// =============================================================================
// USAGE EXAMPLES
// =============================================================================

/*
  In your components:

  import { currentOrg, isFeatureEnabled, getTheme } from '@/lib/org-config';

  // Check if feature is enabled
  if (isFeatureEnabled('enableElectron')) {
    // Show electron option
  }

  // Get theme colors
  const theme = getTheme();
  <div style={{ color: theme.primaryColor }}>...</div>

  // Get backend URL
  const api = new LilyAPI(getBackendUrl());
*/
