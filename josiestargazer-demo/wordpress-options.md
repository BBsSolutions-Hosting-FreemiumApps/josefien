# WordPress Deployment Options for Josie Stargazer

**Document Status:** Draft - For Review and Decision

**Last Updated:** November 8, 2026

**Source:** Official WordPress.com documentation checked November 2026

---

## Overview

This document outlines three deployment routes for implementing the Josie Stargazer website. 
**These are options for consideration, not actions to be taken immediately.**

No deployment, domain changes, or live modifications should be made without explicit approval from Josie Stargazer.

---

## Current State

- **Existing Site:** https://josiestargazer.wordpress.com/
- **Platform:** WordPress.com (hosted)
- **Theme:** Maywood/Varia
- **Forms:** Jetpack forms
- **Status:** English-language spiritual readings and meditation offering

---

## Option A: Stay on Current WordPress.com (Free Plan)

### Description
Continue using the existing WordPress.com free plan with improvements made through native WordPress.com features.

### Implementation Approach

#### 1. Content Rebuilding
- **Action:** Rebuild core sections using native WordPress.com blocks
- **Tools:** Gutenberg block editor
- **Benefits:**
  - Content remains fully editable
  - No custom code required
  - Maintains existing infrastructure
  - Free to implement

#### 2. Service Sections
- Use **Group blocks** for service cards
- Use **Columns blocks** for layout
- Use **Heading, Paragraph, List blocks** for content
- Use **Button blocks** for CTAs

#### 3. Forms
- **Action:** Continue using existing Jetpack forms
- **Alternative:** Use WordPress.com native contact form block
- **Limitations:**
  - Form submissions go to WordPress.com inbox
  - Limited customization on free plan
  - No multi-step forms on free plan

#### 4. Navigation
- **Action:** Update menu structure in WordPress.com Customizer
- **Benefits:** Full control over navigation

#### 5. Styling
- **Action:** Use theme customization options
- **Limitations:**
  - Limited to Maywood/Varia theme options
  - No custom CSS on free plan
  - Color choices limited to theme palette

### What CAN Be Done on Free Plan
- ✅ Rebuild all content with native blocks
- ✅ Update navigation menus
- ✅ Use existing Jetpack forms
- ✅ Add pages (About, Privacy, FAQ)
- ✅ Upload images (with storage limits)
- ✅ Basic SEO settings
- ✅ Mobile-responsive design

### What CANNOT Be Done on Free Plan
- ❌ Add custom CSS
- ❌ Add custom JavaScript
- ❌ Install plugins
- ❌ Upload custom themes
- ❌ Use custom domain (without upgrade)
- ❌ Remove WordPress.com branding
- ❌ Access site files via SFTP
- ❌ Set up staging environment

### Pros
- ✅ No cost
- ✅ No migration needed
- ✅ Maintains existing SEO
- ✅ WordPress.com handles hosting, security, backups
- ✅ Easy to use for non-technical users

### Cons
- ❌ Limited design customization
- ❌ No custom functionality
- ❌ WordPress.com branding remains
- ❌ Limited storage space
- ❌ Cannot use custom domain without upgrade

### Risk Level
**Low** - Minimal risk as existing infrastructure is maintained

### Time Estimate
- Content rebuild: 4-8 hours
- Testing: 2-4 hours
- Total: 6-12 hours

---

## Option B: Upgrade to Paid WordPress.com Plan

### Description
Upgrade to a paid WordPress.com plan to enable additional features while staying on the WordPress.com platform.

### Important Update (November 2026)
**Official WordPress.com documentation now states:**
- Plugins and custom code are available on **ALL paid plans** (not only Business)
- Business plan **additionally** offers:
  - Staging sites
  - SFTP access
  - Advanced tools
  - More storage

### Plan Comparison (as of November 2026)

| Feature | Free | Personal | Premium | Business | Commerce |
|---------|------|----------|---------|----------|----------|
| Custom Domain | ❌ | ✅ | ✅ | ✅ | ✅ |
| Remove WordPress.com ads | ❌ | ✅ | ✅ | ✅ | ✅ |
| Plugins | ❌ | ❌ | ✅ | ✅ | ✅ |
| Custom Code | ❌ | ❌ | ✅ | ✅ | ✅ |
| Theme Uploads | ❌ | ❌ | ❌ | ✅ | ✅ |
| Staging Sites | ❌ | ❌ | ❌ | ✅ | ✅ |
| SFTP Access | ❌ | ❌ | ❌ | ✅ | ✅ |
| Advanced SEO Tools | ❌ | ❌ | ❌ | ✅ | ✅ |
| Google Analytics | ❌ | ❌ | ✅ | ✅ | ✅ |
| Storage | 1 GB | 6 GB | 13 GB | 200 GB | 200 GB |
| Price (monthly, billed annually) | Free | ~$4 | ~$8 | ~$25 | ~$45 |

**Note:** Prices are approximate and vary by region. Check WordPress.com for current pricing.

### Implementation Approach

#### 1. Plan Selection
- **Minimum for custom code:** Premium plan (~$8/month)
- **Recommended for full flexibility:** Business plan (~$25/month)

#### 2. Domain Considerations
- **Option 1:** Use existing josiestargazer.wordpress.com
- **Option 2:** Add custom domain (e.g., josiestargazer.com)
- **Option 3:** Map existing domain if already owned

#### 3. Migration Steps
1. **Verify current plan** - Check what plan is currently active
2. **Backup existing content** - Export content via Tools > Export
3. **Upgrade plan** - Select appropriate paid plan
4. **Test custom code** - Verify plugins and custom code work
5. **Add custom domain** (if desired) - Purchase or connect existing
6. **Implement customizations** - Add custom CSS/JS, plugins as needed
7. **Test thoroughly** - Check all functionality
8. **Redirect if needed** - Set up redirects from old URLs

#### 4. Custom Code Implementation
- **Custom CSS:** Add via Appearance > Customize > Additional CSS
- **Custom JavaScript:** Add via plugin or custom HTML block
- **Plugins:** Install as needed (contact forms, SEO, etc.)

### What CAN Be Done on Paid Plans
- ✅ All features from Free plan
- ✅ Custom CSS (Premium+)
- ✅ Custom JavaScript (Premium+)
- ✅ Plugins (Premium+)
- ✅ Custom domain (Personal+)
- ✅ Remove WordPress.com branding (Personal+)
- ✅ Google Analytics (Premium+)
- ✅ Theme uploads (Business+)
- ✅ Staging sites (Business+)
- ✅ SFTP access (Business+)

### Pros
- ✅ More customization options
- ✅ Can implement demo functionality
- ✅ Still managed hosting (WordPress.com handles security, backups)
- ✅ Can use custom domain
- ✅ Access to plugins

### Cons
- ❌ Monthly cost
- ❌ Still on WordPress.com platform (some limitations remain)
- ❌ Plugin limitations (not all plugins work on WordPress.com)
- ❌ Some advanced features still require Business plan

### Risk Level
**Low to Medium** - Migration within WordPress.com is generally safe, but custom code may need adjustments

### Time Estimate
- Plan upgrade: 1 hour
- Custom code implementation: 4-8 hours
- Testing: 4-8 hours
- Total: 9-17 hours

### Verification Required Before Selection
- [ ] Confirm current WordPress.com plan
- [ ] Verify actual feature availability on each plan
- [ ] Check current feature documentation (November 2026)
- [ ] Confirm plugin compatibility
- [ ] Verify custom code support
- [ ] Check domain availability and ownership
- [ ] Confirm budget for monthly fees

---

## Option C: Migrate to Self-Hosted WordPress

### Description
Migrate from WordPress.com to self-hosted WordPress on a hosting provider like Hostinger, SiteGround, Bluehost, etc.

### Implementation Approach

#### 1. Pre-Migration Checklist
- [ ] **Backup everything** - Full site backup, not just content export
- [ ] **Inventory content** - List all pages, posts, media, menus
- [ ] **Inventory media** - Download all approved images and files
- [ ] **Check domain ownership** - Verify who owns josiestargazer.com (if applicable)
- [ ] **Check DNS access** - Verify access to DNS management
- [ ] **Select hosting provider** - Compare options (Hostinger, etc.)
- [ ] **Purchase hosting** - Set up new hosting account
- [ ] **Set up SSL** - Ensure HTTPS is configured
- [ ] **Set up email** - Configure email for new domain

#### 2. Content Export
- **Action:** Use WordPress.com Tools > Export
- **Format:** WXR (WordPress eXtended RSS)
- **Includes:** Pages, posts, media, menus, custom fields
- **Excludes:** Theme settings, plugins, widgets, custom code
- **Important:** Content export is **NOT** a full site backup

#### 3. Theme and Design
- **Option 1:** Use similar theme (e.g., install Maywood/Varia on self-hosted)
- **Option 2:** Select new theme
- **Option 3:** Custom theme development
- **Action:** Check if Maywood/Varia is available for self-hosted WordPress

#### 4. Plugins
- **Action:** Install necessary plugins
- **Essential:**
  - Contact form plugin (e.g., Contact Form 7, WPForms)
  - SEO plugin (e.g., Yoast SEO, Rank Math)
  - Security plugin (e.g., Wordfence, Sucuri)
  - Backup plugin (e.g., UpdraftPlus)
  - Caching plugin (e.g., WP Rocket, W3 Total Cache)
- **Optional:**
  - Booking plugin (if implementing real booking)
  - Payment plugin (if processing payments)
  - Analytics plugin

#### 5. Forms
- **Action:** Rebuild forms using self-hosted plugins
- **Options:**
  - Contact Form 7
  - WPForms
  - Gravity Forms
  - Fluent Forms
- **Note:** Jetpack forms may not work the same way on self-hosted

#### 6. Migration Steps
1. **Set up new hosting** - Install WordPress
2. **Import content** - Use Tools > Import > WordPress
3. **Reconfigure theme** - Set up theme and customization
4. **Recreate menus** - Menus may not import perfectly
5. **Recreate widgets** - Widgets typically don't import
6. **Set up plugins** - Install and configure necessary plugins
7. **Recreate forms** - Build new forms with selected plugin
8. **Test all functionality** - Verify everything works
9. **Set up redirects** - Configure 301 redirects from old URLs
10. **Update DNS** - Point domain to new hosting (if using custom domain)
11. **Verify SSL** - Ensure HTTPS works
12. **Test email** - Verify contact forms deliver emails

#### 7. Post-Migration
- [ ] Monitor for broken links
- [ ] Check search engine indexing
- [ ] Set up backups
- [ ] Configure security
- [ ] Monitor performance
- [ ] Set up analytics
- [ ] Test on multiple devices

### What CAN Be Done on Self-Hosted
- ✅ Full control over design and functionality
- ✅ Any theme (free or premium)
- ✅ Any plugin (free or premium)
- ✅ Custom code (PHP, CSS, JS)
- ✅ Custom database access
- ✅ Full file system access (via SFTP/FTP)
- ✅ Custom domain
- ✅ Complete branding control
- ✅ Advanced customization

### What to Watch Out For
- ⚠️ **Content export limitations** - Not a full backup
- ⚠️ **Theme differences** - Maywood/Varia may have differences
- ⚠️ **Widget differences** - Widgets may not import
- ⚠️ **Form differences** - Jetpack forms may not work the same
- ⚠️ **Media library** - Images may need to be re-uploaded
- ⚠️ **Permalinks** - May need to be reconfigured
- ⚠️ **SEO impact** - Potential temporary ranking drops
- ⚠️ **Downtime** - Site may be unavailable during migration

### Pros
- ✅ Full control and flexibility
- ✅ No platform limitations
- ✅ Can implement any functionality
- ✅ Lower long-term costs (depending on hosting)
- ✅ Better performance potential
- ✅ Full ownership of data

### Cons
- ❌ Higher responsibility (security, backups, updates)
- ❌ Technical knowledge required
- ❌ Migration complexity
- ❌ Potential downtime during migration
- ❌ SEO impact during transition
- ❌ Ongoing maintenance required

### Risk Level
**Medium to High** - Migration involves multiple steps with potential for data loss or downtime

### Time Estimate
- Pre-migration: 4-8 hours
- Migration: 8-16 hours
- Post-migration testing: 4-8 hours
- Total: 16-32 hours

### Cost Considerations
- **Hosting:** $3-20/month (Hostinger, etc.)
- **Domain:** $10-15/year (if not already owned)
- **Plugins:** $0-200/year (depending on premium plugins)
- **Themes:** $0-100 (one-time or subscription)
- **Total first year:** $50-400 approximately

---

## Comparison Table

| Criteria | Option A (Free) | Option B (Paid) | Option C (Self-Hosted) |
|----------|----------------|-----------------|----------------------|
| **Cost** | Free | $4-45/month | $50-400/year + hosting |
| **Custom Code** | ❌ | ✅ (Premium+) | ✅ |
| **Plugins** | ❌ | ✅ (Premium+) | ✅ |
| **Custom Domain** | ❌ | ✅ (Personal+) | ✅ |
| **Custom Themes** | ❌ | ❌ (Premium), ✅ (Business) | ✅ |
| **Staging** | ❌ | ❌ (Premium), ✅ (Business) | ✅ (with plugin) |
| **SFTP Access** | ❌ | ❌ (Premium), ✅ (Business) | ✅ |
| **Migration Risk** | None | Low | Medium-High |
| **Maintenance** | None | Minimal | Required |
| **Control** | Limited | Moderate | Full |
| **Time to Implement** | 6-12 hours | 9-17 hours | 16-32 hours |
| **Technical Skill** | Low | Low-Medium | Medium-High |

---

## Recommendation Matrix

### Choose Option A (Free) if:
- ✅ Budget is very limited (free)
- ✅ Minimal customization needs
- ✅ Happy with current WordPress.com setup
- ✅ Don't need custom functionality
- ✅ Want zero migration risk

### Choose Option B (Paid) if:
- ✅ Need custom code and plugins
- ✅ Want to stay on WordPress.com
- ✅ Need custom domain
- ✅ Want managed hosting
- ✅ Budget allows $4-45/month
- ✅ Need more storage space

### Choose Option C (Self-Hosted) if:
- ✅ Need full control and flexibility
- ✅ Have technical knowledge or support
- ✅ Want to implement advanced features
- ✅ Long-term cost savings are important
- ✅ Willing to handle maintenance
- ✅ Need specific plugins not available on WordPress.com

---

## Decision Checklist

Before making a decision, verify:

### For All Options
- [ ] Current WordPress.com plan and features
- [ ] Domain ownership and DNS access
- [ ] Budget for ongoing costs
- [ ] Technical support availability
- [ ] Time available for implementation

### For Option B (Paid WordPress.com)
- [ ] Verify plugin compatibility with WordPress.com
- [ ] Confirm custom code support on desired plan
- [ ] Check if Maywood/Varia theme supports needed features
- [ ] Verify storage limits are sufficient

### For Option C (Self-Hosted)
- [ ] Confirm hosting provider capabilities
- [ ] Verify domain transfer process
- [ ] Check SSL certificate availability
- [ ] Confirm backup procedures
- [ ] Verify security measures
- [ ] Check plugin compatibility
- [ ] Confirm email configuration options

---

## Important Warnings

### Do NOT Proceed Without:
1. **Explicit approval from Josie Stargazer** - This is her website and business
2. **Full backup of existing content** - Prevent data loss
3. **Clear understanding of costs** - Both initial and ongoing
4. **Technical support plan** - Who will maintain the site?
5. **Testing plan** - How will you verify everything works?
6. **Rollback plan** - How to revert if something goes wrong?

### Specific Warnings

**For Option A:**
- Free plan has storage limits (1 GB)
- Cannot use custom code
- WordPress.com branding remains

**For Option B:**
- Plugin availability on WordPress.com is limited
- Some plugins may not work properly
- Custom code has limitations
- Prices may increase over time

**For Option C:**
- Migration can be complex and risky
- Downtime is likely during transition
- SEO may be temporarily impacted
- Security and backups are your responsibility
- Ongoing maintenance is required

---

## Next Steps

1. **Review options** with Josie Stargazer
2. **Clarify requirements** - What features are essential?
3. **Assess budget** - What can be spent initially and ongoing?
4. **Assess technical skills** - Who can implement and maintain?
5. **Make decision** based on needs, budget, and resources
6. **Create implementation plan** with timeline and responsibilities
7. **Get explicit approval** before taking any action

---

## Additional Resources

- [WordPress.com Plans Comparison](https://wordpress.com/pricing/)
- [WordPress.com Support](https://wordpress.com/support/)
- [WordPress.org Self-Hosted](https://wordpress.org/)
- [Moving from WordPress.com to WordPress.org](https://wordpress.org/support/article/how-to-move-from-wordpress-com-to-wordpress-org/)
- [Hostinger WordPress Hosting](https://www.hostinger.com/wordpress-hosting)

---

*Document created: November 8, 2026*
*Last verified: November 8, 2026*
*Status: Draft - For Review and Decision*
