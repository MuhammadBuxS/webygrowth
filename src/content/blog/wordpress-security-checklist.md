---
title: "WordPress Security Checklist for Small Businesses"
metaTitle: "WordPress Security Checklist"
description: "A practical WordPress security checklist for UK small businesses: how sites get hacked, ordered fixes from quick wins to deeper work, and what to do if hacked."
keyword: "wordpress security checklist"
pubDate: 2027-01-15
category: "Web Design"
tags: ["WordPress", "Security", "Maintenance"]
relatedService: "wordpress-website-design"
featured: false
faqs:
  - q: "How do I secure my WordPress website?"
    a: "Secure a WordPress site by using strong unique passwords with two-factor authentication, keeping core, plugins and themes updated, deleting anything unused and choosing reputable hosting. Those four steps close most of the routes attackers use against small sites. Add tested backups and sensible user roles, and you will be ahead of most small business websites."
  - q: "Do I need a security plugin for WordPress?"
    a: "A security plugin is useful but not essential, and it cannot compensate for outdated software or weak passwords. Used well, it adds a firewall, login protection and alerts, which are helpful extras. Treat it as a layer on top of updates, good credentials and decent hosting, never a replacement for them."
  - q: "How do WordPress websites usually get hacked?"
    a: "Most small WordPress sites are hacked through outdated or vulnerable plugins, weak or reused admin passwords, and pirated themes or plugins carrying hidden malware. Poor shared hosting, where one compromised neighbour can affect others, and exposed admin logins add to the risk. Attacks are generally automated, so small sites are targeted as readily as large ones."
  - q: "What should I do if my WordPress site has been hacked?"
    a: "If your WordPress site is hacked, contact your host straight away, change every password, and restore from a clean backup taken before the infection. Then update everything, remove anything unfamiliar and find how the attacker got in. Restoring without closing that entry point simply invites the same attack again."
---

A secure WordPress site comes down to a short list of habits: strong unique passwords with two-factor authentication, everything kept up to date, unused plugins removed, reputable hosting and backups you have actually restored from. Most small business hacks exploit one of these basics being missed, not clever attacks. This checklist from WebyGrowth is ordered from quick wins you can do today to deeper work worth doing once.

## How do small WordPress sites actually get compromised?

Small WordPress sites are usually compromised through ordinary, avoidable weaknesses, not targeted attacks. Attackers run automated scans across the internet looking for known flaws, so a small plumber's or dentist's site is found as easily as a large one.

The common routes in:

- **Outdated plugins.** A vulnerability is published, a patch is released, and sites that have not updated remain open. This is the most frequent cause.
- **Weak or reused admin passwords.** If an admin password was leaked from another service, attackers try it on your login page.
- **No two-factor authentication.** Without it, a stolen password is all an attacker needs.
- **Nulled themes and plugins.** Pirated copies of premium software often contain hidden backdoors. They also never receive legitimate updates.
- **Poor hosting neighbours.** On cheap shared hosting without proper isolation, a compromised site next door can put yours at risk.
- **Exposed admin and old accounts.** A default login address, an unused administrator account for a former developer, or a forgotten test user all help attackers.

None of this requires technical brilliance to exploit, which is why it also does not require technical brilliance to prevent.

## What is the WordPress security checklist, in order?

Work through the list below from top to bottom. The early items are quick and prevent the most damage, while the later ones are deeper work you do once and then maintain.

| Priority | Action | Effort | What it prevents |
|---|---|---|---|
| 1 | Strong unique passwords and two-factor authentication | Minutes | Stolen or guessed logins |
| 2 | Least-privilege user roles | Minutes | Damage from a compromised account |
| 3 | Update core, plugins and themes | Weekly | Known vulnerabilities |
| 4 | Delete unused plugins, themes and users | An hour | Unpatched leftovers |
| 5 | Reputable hosting with account isolation | One-off decision | Cross-site contamination |
| 6 | Tested backups stored off the server | Setup plus quarterly test | Permanent loss after an attack |
| 7 | A security plugin used sensibly | An hour | Brute force, known bad traffic |
| 8 | SSL and correct file permissions | Setup | Interception, tampering |
| 9 | Disable the built-in file editor | Minutes | Code injection from a stolen admin login |

## Step 1: Are your passwords and logins strong enough?

Use a long, unique password for every admin account, stored in a password manager, and turn on two-factor authentication. This single step defeats the most common login-based attacks.

Do not reuse a password from any other service, and do not use "admin" as a username. Two-factor authentication through an authenticator app means a leaked password alone is not enough to get in. Apply it to every account that can publish or change settings, as well as to your hosting and domain accounts, which are just as valuable to an attacker.

## Step 2: Does everyone have the right user role?

Give each person the lowest role that lets them do their job. Most people only need Editor or Author, and very few need Administrator.

Review your user list and remove anyone who has left, including former developers and agencies. A forgotten administrator account is a standing invitation. If a contractor needs access, create a separate account for them and delete it when the work finishes, rather than sharing your own login.

## Step 3: Are core, plugins and themes up to date?

Apply updates to WordPress core, plugins and themes promptly, ideally weekly, after taking a backup. Outdated software is the leading way small sites are compromised, so this is the most valuable habit on the list.

Where you can, test significant updates on a staging copy first. Our guide to [WordPress maintenance](/blog/wordpress-maintenance-guide/) explains a safe update order and a realistic routine. Also check that any premium plugin licences are current, because an expired licence can mean you stop receiving security updates.

## Step 4: Have you removed what you do not use?

Delete unused plugins and themes, not just deactivate them. Inactive code can still contain exploitable flaws, and every extra plugin is another thing to keep patched.

Keep one default theme as a fallback if you like, but remove the rest. Replace any plugin that has not been updated by its developer for a long time, or that has been closed on the WordPress plugin directory. Never install nulled or pirated themes or plugins, whatever the saving. Buy from the developer or use a genuine free alternative.

## Step 5: Is your hosting doing its share?

Choose hosting that provides account isolation, current PHP versions, automatic backups and a responsive support team. Cheap hosting that crams hundreds of sites onto one account without isolation is a genuine risk.

Ask potential hosts how they separate accounts, how often they patch their servers and whether they provide a web application firewall. You do not need the most expensive plan, but you should know what you are getting. A host that cannot answer these questions plainly is a warning sign.

## Step 6: Do you have backups you have actually restored from?

A backup only counts if you have restored from it. Store backups off the server, keep several versions and test a restore to a staging copy at least quarterly.

Many site owners discover a backup was incomplete or had silently stopped only when they need it. Check that both files and database are included. Keep at least one copy somewhere an attacker with access to your site could not also delete.

## Step 7: What is the realistic role of a security plugin?

A security plugin adds useful layers such as a firewall, login attempt limits, malware scanning and alerts, but it does not make an outdated or badly configured site safe. Think of it as a smoke alarm, not a fireproof building.

Install one reputable plugin, not several, since overlapping security plugins can conflict and slow the site. Configure it properly, and read the alerts it sends. A plugin that emails warnings nobody reads protects nothing.

## Step 8: What about SSL, file permissions and the file editor?

Use SSL so the site loads over HTTPS, set file permissions to sensible defaults, and disable the built-in theme and plugin file editor. These are one-off configuration tasks that remove easy options for an attacker.

Most UK hosts provide free SSL certificates, so there is little reason to be without one. Correct file permissions stop one compromised process writing everywhere on the server. Disabling the dashboard file editor, a setting in the site configuration, means that even a stolen admin login cannot be used to inject code through the editor. Ask your developer or host if you are unsure how.

## What should you do if your WordPress site is hacked?

Act quickly and in order: contact your host, change every password, restore a clean backup, update everything and then find how the attacker got in. Restoring without closing the entry point means you are likely to be hacked again.

1. **Tell your host.** They can often identify the infection and may be able to isolate the account.
2. **Change passwords** for WordPress admins, hosting, database, FTP and email.
3. **Restore from a clean backup** taken before the problem began.
4. **Update core, plugins and themes**, and delete anything unfamiliar or unused.
5. **Review users** and remove accounts you do not recognise.
6. **Check Search Console** for security warnings and request a review if Google flagged the site.

If you are not confident in doing this, ask a professional rather than guessing, because an incomplete clean-up leaves backdoors in place.

## What does hardening not protect you from?

Hardening reduces the chance of a compromise but does not remove all risk. It cannot protect you from a stolen email account used to reset passwords, a compromised host, a phishing attack on a staff member or a vulnerability published before a patch exists.

It also does nothing for problems that are not security issues, such as slow pages or lost enquiries. If your site is losing leads for other reasons, our guide to [website mistakes that cost you leads](/blog/website-mistakes-losing-leads/) covers the usual suspects. And if the site is built on old foundations that cannot be secured sensibly, a planned [website redesign](/website-redesign/) is often the cleaner fix. When we build new sites through our [WordPress website design](/wordpress-website-design/) service, we keep the plugin list short for exactly this reason.

## Next steps

WebyGrowth offers a free website audit with no obligation, and we will flag outdated plugins, risky set-up and obvious weaknesses we can see. Start with our [free website audit](/free-website-audit/) page.

If you would rather talk it through, use the [contact page](/contact/), email hello@webygrowth.com or message us on WhatsApp on +44 7460 610320, which is the fastest way to reach us.
