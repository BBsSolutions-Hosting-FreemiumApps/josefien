# WordPress Deployment Options

This document outlines three deployment routes for implementing the Josie Stargazer website on WordPress. These are **NOT actions to take immediately** but rather options to consider after reviewing requirements and constraints.

## Important Notes

1. **This is a static demo**: The current implementation is static HTML/CSS/JS with no server-side functionality.
2. **No forced migration**: Staying on the current platform is a valid option.
3. **Verify before deciding**: Check actual plan permissions, feature documentation, and current site state before selecting any route.
4. **Backup first**: Always back up content before making any changes.

---

## Option A: Stay on Current WordPress.com (Free Plan)

### Description
Keep the existing WordPress.com free plan and rebuild the core sections using native WordPress blocks and the existing Jetpack forms.

### What This Involves

#### Content Rebuild
- Recreate the hero section using Cover block or Group block with columns
- Build service cards using Group blocks with columns
- Use existing Jetpack form for session requests
- Create About section with native blocks
- Build FAQ section with native blocks or accordion

#### Features
- **Pros**:
  - No migration needed
  - No cost
  - Content remains editable in WordPress
  - Uses existing infrastructure
  
- **Cons**:
  - Limited customization options
  - Cannot add custom JavaScript on free plan
  - Cannot install plugins on free plan
  - May need to adapt design to WordPress.com constraints

#### Technical Constraints
- **No custom code**: Free plan does not allow custom HTML/CSS/JS
- **No plugins**: Cannot install additional plugins
- **Limited themes**: May need to use Maywood/Varia theme or similar
- **Jetpack forms**: Can use existing form functionality

#### Recommendation
This is the simplest option if:
- The current WordPress.com free plan meets your needs
- You don't need the custom interactive features (multi-step form, FAQ widget)
- You're comfortable rebuilding the content using native blocks

### Steps (if choosing this option)
1. Review current content on WordPress.com
2. Plan block-based layout for each section
3. Rebuild pages using native WordPress blocks
4. Configure existing Jetpack form for session requests
5. Test on mobile and desktop
6. Update as needed

---

## Option B: Upgrade to Paid WordPress.com Plan

### Description
Upgrade to a paid WordPress.com plan to enable custom code and plugins, while keeping the WordPress.com hosting.

### Plan Comparison (as of November 2026)

Based on official WordPress.com documentation checked November 2026:

| Feature | Free Plan | Paid Plans (All) | Business Plan (Additional) |
|---------|-----------|------------------|---------------------------|
| Custom Domain | No | Yes | Yes |
| Remove WordPress.com ads | No | Yes | Yes |
| Plugins | No | **Yes** | Yes |
| Custom Code | No | **Yes** | Yes |
| Themes | Limited | All free themes | All themes |
| Upload custom themes | No | No | **Yes** |
| SFTP access | No | No | **Yes** |
| Staging site | No | No | **Yes** |
| Advanced tools | No | No | **Yes** |

**Important**: As of November 2026, **plugins and custom code are available on ALL paid plans**, not only Business. Business plan additionally offers staging, SFTP, and advanced tools.

### What This Enables
- Install custom plugins for forms, calendar, etc.
- Add custom CSS and JavaScript
- Use custom domain
- Remove WordPress.com branding
- Access to premium themes

### Considerations

#### Before Upgrading
1. **Verify current plan**: Check what plan you're currently on
2. **Check feature documentation**: Confirm which features are available on each paid plan
3. **Verify admin permissions**: Ensure you have admin access to make changes
4. **Review pricing**: Check current pricing for each plan (prices may vary)
5. **Consider needs**: Determine which features you actually need

#### If You Need These Features
- Custom domain: Any paid plan
- Custom code/plugins: Any paid plan
- SFTP/staging: Business plan

### Steps (if choosing this option)
1. Verify current WordPress.com plan and permissions
2. Review official WordPress.com feature documentation
3. Choose appropriate paid plan based on needs
4. Upgrade plan
5. Configure custom domain (if needed)
6. Install necessary plugins
7. Implement custom code or use plugins for desired functionality
8. Migrate or rebuild content
9. Test thoroughly

---

## Option C: Migrate to Self-Hosted WordPress (e.g., Hostinger)

### Description
Export content from WordPress.com and migrate to a self-hosted WordPress installation on a hosting provider like Hostinger.

### What This Enables
- Full control over hosting environment
- Install any plugins or themes
- Custom code without restrictions
- Direct database access
- Custom server configuration

### Important Warnings

#### This is NOT a Simple Process
- Content export is **not a full site backup**
- Plugins and themes may not transfer directly
- Custom functionality may need to be rebuilt
- DNS and email configuration is required

#### Risks
- **Data loss**: Improper migration can lose content
- **Downtime**: Site may be unavailable during migration
- **Broken links**: URLs may change, breaking existing links
- **Email disruption**: Email may stop working if not properly configured
- **SSL issues**: SSL certificate may need to be reconfigured

### Steps (if choosing this option)

#### Phase 1: Preparation
1. **Backup everything**:
   - Export WordPress content (Tools > Export)
   - Download all media (via FTP or media library)
   - Take screenshots of all pages
   - Export any customizer settings
   - Document all plugins and their settings
   
2. **Inventory current site**:
   - List all pages and posts
   - List all plugins and their configurations
   - List all themes and customizations
   - Document current domain and DNS settings
   - Document email configuration

3. **Set up new hosting**:
   - Purchase hosting plan (e.g., Hostinger)
   - Set up domain (transfer or point DNS)
   - Install WordPress
   - Configure SSL certificate
   - Set up email (or verify continuity)

#### Phase 2: Content Migration
1. **Import content**:
   - Use WordPress importer plugin
   - Import XML file from WordPress.com export
   - Note: This may not import everything perfectly
   
2. **Migrate media**:
   - Upload all images and media
   - Verify all media links work
   - Check for broken image references
   
3. **Reconfigure themes**:
   - Install same theme (Maywood/Varia) if available
   - Or choose new theme and reconfigure
   - Customizer settings may need to be redone
   
4. **Reinstall plugins**:
   - Install same plugins if needed
   - Configure plugin settings
   - Test all plugin functionality

#### Phase 3: Custom Development
1. **Implement custom functionality**:
   - Add custom CSS/JS for interactive features
   - Or use plugins for desired functionality
   - Build multi-step form (plugin or custom)
   - Build FAQ widget (plugin or custom)
   
2. **Test thoroughly**:
   - Test all pages on desktop and mobile
   - Test all forms and interactive features
   - Test email functionality
   - Test payment processing (if applicable)

#### Phase 4: Go Live
1. **Configure DNS**:
   - Point domain to new hosting
   - Or transfer domain to new registrar
   - Verify DNS propagation
   
2. **Set up redirects**:
   - Configure 301 redirects from old URLs to new URLs
   - Verify all redirects work
   - Update any hardcoded URLs
   
3. **Test live site**:
   - Test all functionality
   - Verify SSL works
   - Test email
   - Test forms
   - Check search engine indexing

#### Phase 5: Post-Migration
1. **Monitor**:
   - Check for 404 errors
   - Monitor site performance
   - Verify analytics tracking
   
2. **Rollback plan**:
   - Keep old site accessible for rollback
   - Have rollback procedure ready
   - Test rollback procedure

### Tools for Migration
- **WordPress Importer**: Built-in plugin for importing content
- **All-in-One WP Migration**: Plugin for full site migration
- **Duplicator**: Plugin for site backup and migration
- **Manual export/import**: For more control

### Hostinger-Specific Notes
- Hostinger offers one-click WordPress installation
- Hostinger provides free SSL certificates
- Hostinger has email hosting options
- Check Hostinger's WordPress hosting features and limitations
- Verify backup and restore capabilities

---

## Comparison Table

| Factor | Option A: Stay Free | Option B: Paid WP.com | Option C: Self-Hosted |
|--------|---------------------|----------------------|----------------------|
| Cost | Free | Paid (monthly) | Paid (hosting + domain) |
| Custom Code | No | Yes | Yes |
| Plugins | No | Yes | Yes |
| Custom Domain | No | Yes | Yes |
| Hosting Management | None | Managed | Self-managed |
| Migration Effort | Low | Low-Medium | High |
| Technical Skill | Low | Medium | High |
| Flexibility | Low | Medium | High |
| Maintenance | None | Minimal | Required |
| Backup Responsibility | WordPress.com | WordPress.com | You |
| Security | Managed | Managed | Self-managed |

---

## Recommendation

**Start with Option A** (Stay on current WordPress.com free plan) and:
1. Rebuild the content using native WordPress blocks
2. Use the existing Jetpack form for session requests
3. If you find limitations, then consider upgrading to a paid plan

Only consider **Option C** (Self-hosted migration) if:
- You have technical expertise or support
- You need features not available on WordPress.com
- You're willing to take on hosting management responsibilities
- You have a clear migration plan with rollback capability

---

## Next Steps

1. **Review current site**: Understand what you currently have on WordPress.com
2. **Identify requirements**: List what features you need that aren't currently available
3. **Match to options**: See which option provides those features
4. **Verify constraints**: Check plan limitations, permissions, and costs
5. **Make decision**: Choose the option that best fits your needs and capabilities
6. **Plan implementation**: Create a detailed plan before making any changes
7. **Backup**: Always backup before making changes

---

## Additional Resources

- [WordPress.com Plans and Features](https://wordpress.com/plans/)
- [WordPress.com Support](https://wordpress.com/support/)
- [Hostinger WordPress Hosting](https://www.hostinger.com/wordpress-hosting)
- [WordPress.org Documentation](https://wordpress.org/documentation/)

---

**Disclaimer**: This document provides information only. No recommendation is guaranteed to work for your specific situation. Always verify current information, check your specific plan and permissions, and consult with a professional before making changes to your website.
