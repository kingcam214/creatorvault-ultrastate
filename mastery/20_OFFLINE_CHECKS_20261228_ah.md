Source commit: `419198296f5d4c0fb3b7e29baa245349d56b10ac` | Date: 2026-12-28 UTC | Purpose: Reproduce fan-out in the historical VaultLive summary without a database

# Synthetic join fan-out

`vaultlive-db-verification.sql:103-124` joins the viewer, tip and donation tables by stream before summing and counting their rows. We modeled the same cross-product in memory using two viewers, two synthetic tips totaling 800 cents and three synthetic donations totaling 700 cents. The joined rows produce 12 tip counts and 12 donation counts, 4,800 tip cents and 2,800 donation cents, or 7,600 combined cents rather than the actual synthetic 1,500 cents. This demonstrates the query's fan-out under those conditions. No SQL, database, provider, real customer data or application was used, and no real-world incorrect report or payment is established.
