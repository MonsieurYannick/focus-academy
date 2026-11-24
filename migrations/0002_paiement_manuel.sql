-- Paiement manuel (lien Wave, virement sur RIB) : l'élève déclare son paiement, l'administration le valide.
ALTER TABLE payments ADD COLUMN note TEXT;
