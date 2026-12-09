import { prisma } from "../config/prisma.js";
function buildDateAndCategorieWhere(utilisateurId, query) {
    return {
        utilisateurId,
        ...(query.categorie
            ? { categorie: { equals: query.categorie, mode: "insensitive" } }
            : {}),
        ...(query.dateDebut || query.dateFin
            ? {
                date: {
                    ...(query.dateDebut ? { gte: query.dateDebut } : {}),
                    ...(query.dateFin ? { lte: query.dateFin } : {}),
                },
            }
            : {}),
    };
}
// ───────────── Dépenses ─────────────
export async function createDepense(utilisateurId, input) {
    return prisma.depense.create({
        data: {
            libelle: input.libelle,
            montant: input.montant,
            categorie: input.categorie ?? null,
            description: input.description ?? null,
            ...(input.date ? { date: input.date } : {}),
            utilisateurId,
        },
    });
}
export async function listDepenses(utilisateurId, query) {
    const skip = (query.page - 1) * query.limit;
    const where = buildDateAndCategorieWhere(utilisateurId, query);
    const [items, total, agg] = await Promise.all([
        prisma.depense.findMany({
            where,
            skip,
            take: query.limit,
            orderBy: { date: "desc" },
        }),
        prisma.depense.count({ where }),
        prisma.depense.aggregate({
            where,
            _sum: { montant: true },
        }),
    ]);
    return {
        items,
        totalMontant: agg._sum.montant ?? 0,
        pagination: {
            page: query.page,
            limit: query.limit,
            total,
            totalPages: Math.ceil(total / query.limit),
        },
    };
}
export async function updateDepense(id, utilisateurId, input) {
    const existing = await prisma.depense.findUnique({ where: { id } });
    if (!existing) {
        throw Object.assign(new Error("Dépense introuvable."), { statusCode: 404 });
    }
    if (existing.utilisateurId !== utilisateurId) {
        throw Object.assign(new Error("Accès interdit."), { statusCode: 403 });
    }
    return prisma.depense.update({
        where: { id },
        data: {
            ...(input.libelle !== undefined ? { libelle: input.libelle } : {}),
            ...(input.montant !== undefined ? { montant: input.montant } : {}),
            ...(input.categorie !== undefined ? { categorie: input.categorie } : {}),
            ...(input.description !== undefined ? { description: input.description } : {}),
            ...(input.date !== undefined ? { date: input.date } : {}),
        },
    });
}
export async function deleteDepense(id, utilisateurId) {
    const existing = await prisma.depense.findUnique({ where: { id } });
    if (!existing) {
        throw Object.assign(new Error("Dépense introuvable."), { statusCode: 404 });
    }
    if (existing.utilisateurId !== utilisateurId) {
        throw Object.assign(new Error("Accès interdit."), { statusCode: 403 });
    }
    await prisma.depense.delete({ where: { id } });
}
// ───────────── Recettes ─────────────
export async function createRecette(utilisateurId, input) {
    if (input.produitId) {
        const produit = await prisma.produit.findUnique({
            where: { id: input.produitId },
            select: { id: true, vendeurId: true },
        });
        if (!produit) {
            throw Object.assign(new Error("Produit lié introuvable."), { statusCode: 404 });
        }
        if (produit.vendeurId !== utilisateurId) {
            throw Object.assign(new Error("Ce produit ne vous appartient pas."), { statusCode: 403 });
        }
    }
    return prisma.recette.create({
        data: {
            libelle: input.libelle,
            montant: input.montant,
            categorie: input.categorie ?? null,
            description: input.description ?? null,
            ...(input.date ? { date: input.date } : {}),
            utilisateurId,
            produitId: input.produitId ?? null,
        },
        include: {
            produit: { select: { id: true, nom: true, unite: true } },
        },
    });
}
export async function listRecettes(utilisateurId, query) {
    const skip = (query.page - 1) * query.limit;
    const where = buildDateAndCategorieWhere(utilisateurId, query);
    const [items, total, agg] = await Promise.all([
        prisma.recette.findMany({
            where,
            skip,
            take: query.limit,
            orderBy: { date: "desc" },
            include: {
                produit: { select: { id: true, nom: true, unite: true } },
            },
        }),
        prisma.recette.count({ where }),
        prisma.recette.aggregate({
            where,
            _sum: { montant: true },
        }),
    ]);
    return {
        items,
        totalMontant: agg._sum.montant ?? 0,
        pagination: {
            page: query.page,
            limit: query.limit,
            total,
            totalPages: Math.ceil(total / query.limit),
        },
    };
}
export async function updateRecette(id, utilisateurId, input) {
    const existing = await prisma.recette.findUnique({ where: { id } });
    if (!existing) {
        throw Object.assign(new Error("Recette introuvable."), { statusCode: 404 });
    }
    if (existing.utilisateurId !== utilisateurId) {
        throw Object.assign(new Error("Accès interdit."), { statusCode: 403 });
    }
    if (input.produitId) {
        const produit = await prisma.produit.findUnique({
            where: { id: input.produitId },
            select: { id: true, vendeurId: true },
        });
        if (!produit) {
            throw Object.assign(new Error("Produit lié introuvable."), { statusCode: 404 });
        }
        if (produit.vendeurId !== utilisateurId) {
            throw Object.assign(new Error("Ce produit ne vous appartient pas."), { statusCode: 403 });
        }
    }
    return prisma.recette.update({
        where: { id },
        data: {
            ...(input.libelle !== undefined ? { libelle: input.libelle } : {}),
            ...(input.montant !== undefined ? { montant: input.montant } : {}),
            ...(input.categorie !== undefined ? { categorie: input.categorie } : {}),
            ...(input.description !== undefined ? { description: input.description } : {}),
            ...(input.date !== undefined ? { date: input.date } : {}),
            ...(input.produitId !== undefined ? { produitId: input.produitId } : {}),
        },
        include: {
            produit: { select: { id: true, nom: true, unite: true } },
        },
    });
}
export async function deleteRecette(id, utilisateurId) {
    const existing = await prisma.recette.findUnique({ where: { id } });
    if (!existing) {
        throw Object.assign(new Error("Recette introuvable."), { statusCode: 404 });
    }
    if (existing.utilisateurId !== utilisateurId) {
        throw Object.assign(new Error("Accès interdit."), { statusCode: 403 });
    }
    await prisma.recette.delete({ where: { id } });
}
// ───────────── Bilan financier ─────────────
export async function getBilanFinancier(utilisateurId, query) {
    const where = buildDateAndCategorieWhere(utilisateurId, query);
    const [depensesAgg, recettesAgg] = await Promise.all([
        prisma.depense.aggregate({ where, _sum: { montant: true } }),
        prisma.recette.aggregate({ where, _sum: { montant: true } }),
    ]);
    const totalDepenses = Number(depensesAgg._sum.montant ?? 0);
    const totalRecettes = Number(recettesAgg._sum.montant ?? 0);
    return {
        totalRecettes,
        totalDepenses,
        soldeNet: totalRecettes - totalDepenses,
    };
}
//# sourceMappingURL=finances.services.js.map