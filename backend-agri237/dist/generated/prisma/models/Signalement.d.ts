import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model Signalement
 *
 */
export type SignalementModel = runtime.Types.Result.DefaultSelection<Prisma.$SignalementPayload>;
export type AggregateSignalement = {
    _count: SignalementCountAggregateOutputType | null;
    _min: SignalementMinAggregateOutputType | null;
    _max: SignalementMaxAggregateOutputType | null;
};
export type SignalementMinAggregateOutputType = {
    id: string | null;
    motif: string | null;
    description: string | null;
    statut: $Enums.StatutSignalement | null;
    createdAt: Date | null;
    traiteLe: Date | null;
    auteurId: string | null;
    cibleId: string | null;
    produitId: string | null;
    adminId: string | null;
};
export type SignalementMaxAggregateOutputType = {
    id: string | null;
    motif: string | null;
    description: string | null;
    statut: $Enums.StatutSignalement | null;
    createdAt: Date | null;
    traiteLe: Date | null;
    auteurId: string | null;
    cibleId: string | null;
    produitId: string | null;
    adminId: string | null;
};
export type SignalementCountAggregateOutputType = {
    id: number;
    motif: number;
    description: number;
    statut: number;
    createdAt: number;
    traiteLe: number;
    auteurId: number;
    cibleId: number;
    produitId: number;
    adminId: number;
    _all: number;
};
export type SignalementMinAggregateInputType = {
    id?: true;
    motif?: true;
    description?: true;
    statut?: true;
    createdAt?: true;
    traiteLe?: true;
    auteurId?: true;
    cibleId?: true;
    produitId?: true;
    adminId?: true;
};
export type SignalementMaxAggregateInputType = {
    id?: true;
    motif?: true;
    description?: true;
    statut?: true;
    createdAt?: true;
    traiteLe?: true;
    auteurId?: true;
    cibleId?: true;
    produitId?: true;
    adminId?: true;
};
export type SignalementCountAggregateInputType = {
    id?: true;
    motif?: true;
    description?: true;
    statut?: true;
    createdAt?: true;
    traiteLe?: true;
    auteurId?: true;
    cibleId?: true;
    produitId?: true;
    adminId?: true;
    _all?: true;
};
export type SignalementAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Signalement to aggregate.
     */
    where?: Prisma.SignalementWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Signalements to fetch.
     */
    orderBy?: Prisma.SignalementOrderByWithRelationInput | Prisma.SignalementOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.SignalementWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Signalements from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Signalements.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Signalements
    **/
    _count?: true | SignalementCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: SignalementMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: SignalementMaxAggregateInputType;
};
export type GetSignalementAggregateType<T extends SignalementAggregateArgs> = {
    [P in keyof T & keyof AggregateSignalement]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSignalement[P]> : Prisma.GetScalarType<T[P], AggregateSignalement[P]>;
};
export type SignalementGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SignalementWhereInput;
    orderBy?: Prisma.SignalementOrderByWithAggregationInput | Prisma.SignalementOrderByWithAggregationInput[];
    by: Prisma.SignalementScalarFieldEnum[] | Prisma.SignalementScalarFieldEnum;
    having?: Prisma.SignalementScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SignalementCountAggregateInputType | true;
    _min?: SignalementMinAggregateInputType;
    _max?: SignalementMaxAggregateInputType;
};
export type SignalementGroupByOutputType = {
    id: string;
    motif: string;
    description: string | null;
    statut: $Enums.StatutSignalement;
    createdAt: Date;
    traiteLe: Date | null;
    auteurId: string;
    cibleId: string;
    produitId: string | null;
    adminId: string | null;
    _count: SignalementCountAggregateOutputType | null;
    _min: SignalementMinAggregateOutputType | null;
    _max: SignalementMaxAggregateOutputType | null;
};
export type GetSignalementGroupByPayload<T extends SignalementGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SignalementGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SignalementGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SignalementGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SignalementGroupByOutputType[P]>;
}>>;
export type SignalementWhereInput = {
    AND?: Prisma.SignalementWhereInput | Prisma.SignalementWhereInput[];
    OR?: Prisma.SignalementWhereInput[];
    NOT?: Prisma.SignalementWhereInput | Prisma.SignalementWhereInput[];
    id?: Prisma.StringFilter<"Signalement"> | string;
    motif?: Prisma.StringFilter<"Signalement"> | string;
    description?: Prisma.StringNullableFilter<"Signalement"> | string | null;
    statut?: Prisma.EnumStatutSignalementFilter<"Signalement"> | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeFilter<"Signalement"> | Date | string;
    traiteLe?: Prisma.DateTimeNullableFilter<"Signalement"> | Date | string | null;
    auteurId?: Prisma.StringFilter<"Signalement"> | string;
    cibleId?: Prisma.StringFilter<"Signalement"> | string;
    produitId?: Prisma.StringNullableFilter<"Signalement"> | string | null;
    adminId?: Prisma.StringNullableFilter<"Signalement"> | string | null;
    auteur?: Prisma.XOR<Prisma.UtilisateurScalarRelationFilter, Prisma.UtilisateurWhereInput>;
    cible?: Prisma.XOR<Prisma.UtilisateurScalarRelationFilter, Prisma.UtilisateurWhereInput>;
    produit?: Prisma.XOR<Prisma.ProduitNullableScalarRelationFilter, Prisma.ProduitWhereInput> | null;
    admin?: Prisma.XOR<Prisma.UtilisateurNullableScalarRelationFilter, Prisma.UtilisateurWhereInput> | null;
};
export type SignalementOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    motif?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    statut?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    traiteLe?: Prisma.SortOrderInput | Prisma.SortOrder;
    auteurId?: Prisma.SortOrder;
    cibleId?: Prisma.SortOrder;
    produitId?: Prisma.SortOrderInput | Prisma.SortOrder;
    adminId?: Prisma.SortOrderInput | Prisma.SortOrder;
    auteur?: Prisma.UtilisateurOrderByWithRelationInput;
    cible?: Prisma.UtilisateurOrderByWithRelationInput;
    produit?: Prisma.ProduitOrderByWithRelationInput;
    admin?: Prisma.UtilisateurOrderByWithRelationInput;
};
export type SignalementWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.SignalementWhereInput | Prisma.SignalementWhereInput[];
    OR?: Prisma.SignalementWhereInput[];
    NOT?: Prisma.SignalementWhereInput | Prisma.SignalementWhereInput[];
    motif?: Prisma.StringFilter<"Signalement"> | string;
    description?: Prisma.StringNullableFilter<"Signalement"> | string | null;
    statut?: Prisma.EnumStatutSignalementFilter<"Signalement"> | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeFilter<"Signalement"> | Date | string;
    traiteLe?: Prisma.DateTimeNullableFilter<"Signalement"> | Date | string | null;
    auteurId?: Prisma.StringFilter<"Signalement"> | string;
    cibleId?: Prisma.StringFilter<"Signalement"> | string;
    produitId?: Prisma.StringNullableFilter<"Signalement"> | string | null;
    adminId?: Prisma.StringNullableFilter<"Signalement"> | string | null;
    auteur?: Prisma.XOR<Prisma.UtilisateurScalarRelationFilter, Prisma.UtilisateurWhereInput>;
    cible?: Prisma.XOR<Prisma.UtilisateurScalarRelationFilter, Prisma.UtilisateurWhereInput>;
    produit?: Prisma.XOR<Prisma.ProduitNullableScalarRelationFilter, Prisma.ProduitWhereInput> | null;
    admin?: Prisma.XOR<Prisma.UtilisateurNullableScalarRelationFilter, Prisma.UtilisateurWhereInput> | null;
}, "id">;
export type SignalementOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    motif?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    statut?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    traiteLe?: Prisma.SortOrderInput | Prisma.SortOrder;
    auteurId?: Prisma.SortOrder;
    cibleId?: Prisma.SortOrder;
    produitId?: Prisma.SortOrderInput | Prisma.SortOrder;
    adminId?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.SignalementCountOrderByAggregateInput;
    _max?: Prisma.SignalementMaxOrderByAggregateInput;
    _min?: Prisma.SignalementMinOrderByAggregateInput;
};
export type SignalementScalarWhereWithAggregatesInput = {
    AND?: Prisma.SignalementScalarWhereWithAggregatesInput | Prisma.SignalementScalarWhereWithAggregatesInput[];
    OR?: Prisma.SignalementScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SignalementScalarWhereWithAggregatesInput | Prisma.SignalementScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Signalement"> | string;
    motif?: Prisma.StringWithAggregatesFilter<"Signalement"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Signalement"> | string | null;
    statut?: Prisma.EnumStatutSignalementWithAggregatesFilter<"Signalement"> | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Signalement"> | Date | string;
    traiteLe?: Prisma.DateTimeNullableWithAggregatesFilter<"Signalement"> | Date | string | null;
    auteurId?: Prisma.StringWithAggregatesFilter<"Signalement"> | string;
    cibleId?: Prisma.StringWithAggregatesFilter<"Signalement"> | string;
    produitId?: Prisma.StringNullableWithAggregatesFilter<"Signalement"> | string | null;
    adminId?: Prisma.StringNullableWithAggregatesFilter<"Signalement"> | string | null;
};
export type SignalementCreateInput = {
    id?: string;
    motif: string;
    description?: string | null;
    statut?: $Enums.StatutSignalement;
    createdAt?: Date | string;
    traiteLe?: Date | string | null;
    auteur: Prisma.UtilisateurCreateNestedOneWithoutSignalementsEnvoyesInput;
    cible: Prisma.UtilisateurCreateNestedOneWithoutSignalementsRecusInput;
    produit?: Prisma.ProduitCreateNestedOneWithoutSignalementsInput;
    admin?: Prisma.UtilisateurCreateNestedOneWithoutSignalementsTraitesInput;
};
export type SignalementUncheckedCreateInput = {
    id?: string;
    motif: string;
    description?: string | null;
    statut?: $Enums.StatutSignalement;
    createdAt?: Date | string;
    traiteLe?: Date | string | null;
    auteurId: string;
    cibleId: string;
    produitId?: string | null;
    adminId?: string | null;
};
export type SignalementUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    motif?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    statut?: Prisma.EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    traiteLe?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    auteur?: Prisma.UtilisateurUpdateOneRequiredWithoutSignalementsEnvoyesNestedInput;
    cible?: Prisma.UtilisateurUpdateOneRequiredWithoutSignalementsRecusNestedInput;
    produit?: Prisma.ProduitUpdateOneWithoutSignalementsNestedInput;
    admin?: Prisma.UtilisateurUpdateOneWithoutSignalementsTraitesNestedInput;
};
export type SignalementUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    motif?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    statut?: Prisma.EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    traiteLe?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    auteurId?: Prisma.StringFieldUpdateOperationsInput | string;
    cibleId?: Prisma.StringFieldUpdateOperationsInput | string;
    produitId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adminId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type SignalementCreateManyInput = {
    id?: string;
    motif: string;
    description?: string | null;
    statut?: $Enums.StatutSignalement;
    createdAt?: Date | string;
    traiteLe?: Date | string | null;
    auteurId: string;
    cibleId: string;
    produitId?: string | null;
    adminId?: string | null;
};
export type SignalementUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    motif?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    statut?: Prisma.EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    traiteLe?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type SignalementUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    motif?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    statut?: Prisma.EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    traiteLe?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    auteurId?: Prisma.StringFieldUpdateOperationsInput | string;
    cibleId?: Prisma.StringFieldUpdateOperationsInput | string;
    produitId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adminId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type SignalementListRelationFilter = {
    every?: Prisma.SignalementWhereInput;
    some?: Prisma.SignalementWhereInput;
    none?: Prisma.SignalementWhereInput;
};
export type SignalementOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SignalementCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    motif?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    statut?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    traiteLe?: Prisma.SortOrder;
    auteurId?: Prisma.SortOrder;
    cibleId?: Prisma.SortOrder;
    produitId?: Prisma.SortOrder;
    adminId?: Prisma.SortOrder;
};
export type SignalementMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    motif?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    statut?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    traiteLe?: Prisma.SortOrder;
    auteurId?: Prisma.SortOrder;
    cibleId?: Prisma.SortOrder;
    produitId?: Prisma.SortOrder;
    adminId?: Prisma.SortOrder;
};
export type SignalementMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    motif?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    statut?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    traiteLe?: Prisma.SortOrder;
    auteurId?: Prisma.SortOrder;
    cibleId?: Prisma.SortOrder;
    produitId?: Prisma.SortOrder;
    adminId?: Prisma.SortOrder;
};
export type SignalementCreateNestedManyWithoutAuteurInput = {
    create?: Prisma.XOR<Prisma.SignalementCreateWithoutAuteurInput, Prisma.SignalementUncheckedCreateWithoutAuteurInput> | Prisma.SignalementCreateWithoutAuteurInput[] | Prisma.SignalementUncheckedCreateWithoutAuteurInput[];
    connectOrCreate?: Prisma.SignalementCreateOrConnectWithoutAuteurInput | Prisma.SignalementCreateOrConnectWithoutAuteurInput[];
    createMany?: Prisma.SignalementCreateManyAuteurInputEnvelope;
    connect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
};
export type SignalementCreateNestedManyWithoutCibleInput = {
    create?: Prisma.XOR<Prisma.SignalementCreateWithoutCibleInput, Prisma.SignalementUncheckedCreateWithoutCibleInput> | Prisma.SignalementCreateWithoutCibleInput[] | Prisma.SignalementUncheckedCreateWithoutCibleInput[];
    connectOrCreate?: Prisma.SignalementCreateOrConnectWithoutCibleInput | Prisma.SignalementCreateOrConnectWithoutCibleInput[];
    createMany?: Prisma.SignalementCreateManyCibleInputEnvelope;
    connect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
};
export type SignalementCreateNestedManyWithoutAdminInput = {
    create?: Prisma.XOR<Prisma.SignalementCreateWithoutAdminInput, Prisma.SignalementUncheckedCreateWithoutAdminInput> | Prisma.SignalementCreateWithoutAdminInput[] | Prisma.SignalementUncheckedCreateWithoutAdminInput[];
    connectOrCreate?: Prisma.SignalementCreateOrConnectWithoutAdminInput | Prisma.SignalementCreateOrConnectWithoutAdminInput[];
    createMany?: Prisma.SignalementCreateManyAdminInputEnvelope;
    connect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
};
export type SignalementUncheckedCreateNestedManyWithoutAuteurInput = {
    create?: Prisma.XOR<Prisma.SignalementCreateWithoutAuteurInput, Prisma.SignalementUncheckedCreateWithoutAuteurInput> | Prisma.SignalementCreateWithoutAuteurInput[] | Prisma.SignalementUncheckedCreateWithoutAuteurInput[];
    connectOrCreate?: Prisma.SignalementCreateOrConnectWithoutAuteurInput | Prisma.SignalementCreateOrConnectWithoutAuteurInput[];
    createMany?: Prisma.SignalementCreateManyAuteurInputEnvelope;
    connect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
};
export type SignalementUncheckedCreateNestedManyWithoutCibleInput = {
    create?: Prisma.XOR<Prisma.SignalementCreateWithoutCibleInput, Prisma.SignalementUncheckedCreateWithoutCibleInput> | Prisma.SignalementCreateWithoutCibleInput[] | Prisma.SignalementUncheckedCreateWithoutCibleInput[];
    connectOrCreate?: Prisma.SignalementCreateOrConnectWithoutCibleInput | Prisma.SignalementCreateOrConnectWithoutCibleInput[];
    createMany?: Prisma.SignalementCreateManyCibleInputEnvelope;
    connect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
};
export type SignalementUncheckedCreateNestedManyWithoutAdminInput = {
    create?: Prisma.XOR<Prisma.SignalementCreateWithoutAdminInput, Prisma.SignalementUncheckedCreateWithoutAdminInput> | Prisma.SignalementCreateWithoutAdminInput[] | Prisma.SignalementUncheckedCreateWithoutAdminInput[];
    connectOrCreate?: Prisma.SignalementCreateOrConnectWithoutAdminInput | Prisma.SignalementCreateOrConnectWithoutAdminInput[];
    createMany?: Prisma.SignalementCreateManyAdminInputEnvelope;
    connect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
};
export type SignalementUpdateManyWithoutAuteurNestedInput = {
    create?: Prisma.XOR<Prisma.SignalementCreateWithoutAuteurInput, Prisma.SignalementUncheckedCreateWithoutAuteurInput> | Prisma.SignalementCreateWithoutAuteurInput[] | Prisma.SignalementUncheckedCreateWithoutAuteurInput[];
    connectOrCreate?: Prisma.SignalementCreateOrConnectWithoutAuteurInput | Prisma.SignalementCreateOrConnectWithoutAuteurInput[];
    upsert?: Prisma.SignalementUpsertWithWhereUniqueWithoutAuteurInput | Prisma.SignalementUpsertWithWhereUniqueWithoutAuteurInput[];
    createMany?: Prisma.SignalementCreateManyAuteurInputEnvelope;
    set?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    disconnect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    delete?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    connect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    update?: Prisma.SignalementUpdateWithWhereUniqueWithoutAuteurInput | Prisma.SignalementUpdateWithWhereUniqueWithoutAuteurInput[];
    updateMany?: Prisma.SignalementUpdateManyWithWhereWithoutAuteurInput | Prisma.SignalementUpdateManyWithWhereWithoutAuteurInput[];
    deleteMany?: Prisma.SignalementScalarWhereInput | Prisma.SignalementScalarWhereInput[];
};
export type SignalementUpdateManyWithoutCibleNestedInput = {
    create?: Prisma.XOR<Prisma.SignalementCreateWithoutCibleInput, Prisma.SignalementUncheckedCreateWithoutCibleInput> | Prisma.SignalementCreateWithoutCibleInput[] | Prisma.SignalementUncheckedCreateWithoutCibleInput[];
    connectOrCreate?: Prisma.SignalementCreateOrConnectWithoutCibleInput | Prisma.SignalementCreateOrConnectWithoutCibleInput[];
    upsert?: Prisma.SignalementUpsertWithWhereUniqueWithoutCibleInput | Prisma.SignalementUpsertWithWhereUniqueWithoutCibleInput[];
    createMany?: Prisma.SignalementCreateManyCibleInputEnvelope;
    set?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    disconnect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    delete?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    connect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    update?: Prisma.SignalementUpdateWithWhereUniqueWithoutCibleInput | Prisma.SignalementUpdateWithWhereUniqueWithoutCibleInput[];
    updateMany?: Prisma.SignalementUpdateManyWithWhereWithoutCibleInput | Prisma.SignalementUpdateManyWithWhereWithoutCibleInput[];
    deleteMany?: Prisma.SignalementScalarWhereInput | Prisma.SignalementScalarWhereInput[];
};
export type SignalementUpdateManyWithoutAdminNestedInput = {
    create?: Prisma.XOR<Prisma.SignalementCreateWithoutAdminInput, Prisma.SignalementUncheckedCreateWithoutAdminInput> | Prisma.SignalementCreateWithoutAdminInput[] | Prisma.SignalementUncheckedCreateWithoutAdminInput[];
    connectOrCreate?: Prisma.SignalementCreateOrConnectWithoutAdminInput | Prisma.SignalementCreateOrConnectWithoutAdminInput[];
    upsert?: Prisma.SignalementUpsertWithWhereUniqueWithoutAdminInput | Prisma.SignalementUpsertWithWhereUniqueWithoutAdminInput[];
    createMany?: Prisma.SignalementCreateManyAdminInputEnvelope;
    set?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    disconnect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    delete?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    connect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    update?: Prisma.SignalementUpdateWithWhereUniqueWithoutAdminInput | Prisma.SignalementUpdateWithWhereUniqueWithoutAdminInput[];
    updateMany?: Prisma.SignalementUpdateManyWithWhereWithoutAdminInput | Prisma.SignalementUpdateManyWithWhereWithoutAdminInput[];
    deleteMany?: Prisma.SignalementScalarWhereInput | Prisma.SignalementScalarWhereInput[];
};
export type SignalementUncheckedUpdateManyWithoutAuteurNestedInput = {
    create?: Prisma.XOR<Prisma.SignalementCreateWithoutAuteurInput, Prisma.SignalementUncheckedCreateWithoutAuteurInput> | Prisma.SignalementCreateWithoutAuteurInput[] | Prisma.SignalementUncheckedCreateWithoutAuteurInput[];
    connectOrCreate?: Prisma.SignalementCreateOrConnectWithoutAuteurInput | Prisma.SignalementCreateOrConnectWithoutAuteurInput[];
    upsert?: Prisma.SignalementUpsertWithWhereUniqueWithoutAuteurInput | Prisma.SignalementUpsertWithWhereUniqueWithoutAuteurInput[];
    createMany?: Prisma.SignalementCreateManyAuteurInputEnvelope;
    set?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    disconnect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    delete?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    connect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    update?: Prisma.SignalementUpdateWithWhereUniqueWithoutAuteurInput | Prisma.SignalementUpdateWithWhereUniqueWithoutAuteurInput[];
    updateMany?: Prisma.SignalementUpdateManyWithWhereWithoutAuteurInput | Prisma.SignalementUpdateManyWithWhereWithoutAuteurInput[];
    deleteMany?: Prisma.SignalementScalarWhereInput | Prisma.SignalementScalarWhereInput[];
};
export type SignalementUncheckedUpdateManyWithoutCibleNestedInput = {
    create?: Prisma.XOR<Prisma.SignalementCreateWithoutCibleInput, Prisma.SignalementUncheckedCreateWithoutCibleInput> | Prisma.SignalementCreateWithoutCibleInput[] | Prisma.SignalementUncheckedCreateWithoutCibleInput[];
    connectOrCreate?: Prisma.SignalementCreateOrConnectWithoutCibleInput | Prisma.SignalementCreateOrConnectWithoutCibleInput[];
    upsert?: Prisma.SignalementUpsertWithWhereUniqueWithoutCibleInput | Prisma.SignalementUpsertWithWhereUniqueWithoutCibleInput[];
    createMany?: Prisma.SignalementCreateManyCibleInputEnvelope;
    set?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    disconnect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    delete?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    connect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    update?: Prisma.SignalementUpdateWithWhereUniqueWithoutCibleInput | Prisma.SignalementUpdateWithWhereUniqueWithoutCibleInput[];
    updateMany?: Prisma.SignalementUpdateManyWithWhereWithoutCibleInput | Prisma.SignalementUpdateManyWithWhereWithoutCibleInput[];
    deleteMany?: Prisma.SignalementScalarWhereInput | Prisma.SignalementScalarWhereInput[];
};
export type SignalementUncheckedUpdateManyWithoutAdminNestedInput = {
    create?: Prisma.XOR<Prisma.SignalementCreateWithoutAdminInput, Prisma.SignalementUncheckedCreateWithoutAdminInput> | Prisma.SignalementCreateWithoutAdminInput[] | Prisma.SignalementUncheckedCreateWithoutAdminInput[];
    connectOrCreate?: Prisma.SignalementCreateOrConnectWithoutAdminInput | Prisma.SignalementCreateOrConnectWithoutAdminInput[];
    upsert?: Prisma.SignalementUpsertWithWhereUniqueWithoutAdminInput | Prisma.SignalementUpsertWithWhereUniqueWithoutAdminInput[];
    createMany?: Prisma.SignalementCreateManyAdminInputEnvelope;
    set?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    disconnect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    delete?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    connect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    update?: Prisma.SignalementUpdateWithWhereUniqueWithoutAdminInput | Prisma.SignalementUpdateWithWhereUniqueWithoutAdminInput[];
    updateMany?: Prisma.SignalementUpdateManyWithWhereWithoutAdminInput | Prisma.SignalementUpdateManyWithWhereWithoutAdminInput[];
    deleteMany?: Prisma.SignalementScalarWhereInput | Prisma.SignalementScalarWhereInput[];
};
export type SignalementCreateNestedManyWithoutProduitInput = {
    create?: Prisma.XOR<Prisma.SignalementCreateWithoutProduitInput, Prisma.SignalementUncheckedCreateWithoutProduitInput> | Prisma.SignalementCreateWithoutProduitInput[] | Prisma.SignalementUncheckedCreateWithoutProduitInput[];
    connectOrCreate?: Prisma.SignalementCreateOrConnectWithoutProduitInput | Prisma.SignalementCreateOrConnectWithoutProduitInput[];
    createMany?: Prisma.SignalementCreateManyProduitInputEnvelope;
    connect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
};
export type SignalementUncheckedCreateNestedManyWithoutProduitInput = {
    create?: Prisma.XOR<Prisma.SignalementCreateWithoutProduitInput, Prisma.SignalementUncheckedCreateWithoutProduitInput> | Prisma.SignalementCreateWithoutProduitInput[] | Prisma.SignalementUncheckedCreateWithoutProduitInput[];
    connectOrCreate?: Prisma.SignalementCreateOrConnectWithoutProduitInput | Prisma.SignalementCreateOrConnectWithoutProduitInput[];
    createMany?: Prisma.SignalementCreateManyProduitInputEnvelope;
    connect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
};
export type SignalementUpdateManyWithoutProduitNestedInput = {
    create?: Prisma.XOR<Prisma.SignalementCreateWithoutProduitInput, Prisma.SignalementUncheckedCreateWithoutProduitInput> | Prisma.SignalementCreateWithoutProduitInput[] | Prisma.SignalementUncheckedCreateWithoutProduitInput[];
    connectOrCreate?: Prisma.SignalementCreateOrConnectWithoutProduitInput | Prisma.SignalementCreateOrConnectWithoutProduitInput[];
    upsert?: Prisma.SignalementUpsertWithWhereUniqueWithoutProduitInput | Prisma.SignalementUpsertWithWhereUniqueWithoutProduitInput[];
    createMany?: Prisma.SignalementCreateManyProduitInputEnvelope;
    set?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    disconnect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    delete?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    connect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    update?: Prisma.SignalementUpdateWithWhereUniqueWithoutProduitInput | Prisma.SignalementUpdateWithWhereUniqueWithoutProduitInput[];
    updateMany?: Prisma.SignalementUpdateManyWithWhereWithoutProduitInput | Prisma.SignalementUpdateManyWithWhereWithoutProduitInput[];
    deleteMany?: Prisma.SignalementScalarWhereInput | Prisma.SignalementScalarWhereInput[];
};
export type SignalementUncheckedUpdateManyWithoutProduitNestedInput = {
    create?: Prisma.XOR<Prisma.SignalementCreateWithoutProduitInput, Prisma.SignalementUncheckedCreateWithoutProduitInput> | Prisma.SignalementCreateWithoutProduitInput[] | Prisma.SignalementUncheckedCreateWithoutProduitInput[];
    connectOrCreate?: Prisma.SignalementCreateOrConnectWithoutProduitInput | Prisma.SignalementCreateOrConnectWithoutProduitInput[];
    upsert?: Prisma.SignalementUpsertWithWhereUniqueWithoutProduitInput | Prisma.SignalementUpsertWithWhereUniqueWithoutProduitInput[];
    createMany?: Prisma.SignalementCreateManyProduitInputEnvelope;
    set?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    disconnect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    delete?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    connect?: Prisma.SignalementWhereUniqueInput | Prisma.SignalementWhereUniqueInput[];
    update?: Prisma.SignalementUpdateWithWhereUniqueWithoutProduitInput | Prisma.SignalementUpdateWithWhereUniqueWithoutProduitInput[];
    updateMany?: Prisma.SignalementUpdateManyWithWhereWithoutProduitInput | Prisma.SignalementUpdateManyWithWhereWithoutProduitInput[];
    deleteMany?: Prisma.SignalementScalarWhereInput | Prisma.SignalementScalarWhereInput[];
};
export type EnumStatutSignalementFieldUpdateOperationsInput = {
    set?: $Enums.StatutSignalement;
};
export type SignalementCreateWithoutAuteurInput = {
    id?: string;
    motif: string;
    description?: string | null;
    statut?: $Enums.StatutSignalement;
    createdAt?: Date | string;
    traiteLe?: Date | string | null;
    cible: Prisma.UtilisateurCreateNestedOneWithoutSignalementsRecusInput;
    produit?: Prisma.ProduitCreateNestedOneWithoutSignalementsInput;
    admin?: Prisma.UtilisateurCreateNestedOneWithoutSignalementsTraitesInput;
};
export type SignalementUncheckedCreateWithoutAuteurInput = {
    id?: string;
    motif: string;
    description?: string | null;
    statut?: $Enums.StatutSignalement;
    createdAt?: Date | string;
    traiteLe?: Date | string | null;
    cibleId: string;
    produitId?: string | null;
    adminId?: string | null;
};
export type SignalementCreateOrConnectWithoutAuteurInput = {
    where: Prisma.SignalementWhereUniqueInput;
    create: Prisma.XOR<Prisma.SignalementCreateWithoutAuteurInput, Prisma.SignalementUncheckedCreateWithoutAuteurInput>;
};
export type SignalementCreateManyAuteurInputEnvelope = {
    data: Prisma.SignalementCreateManyAuteurInput | Prisma.SignalementCreateManyAuteurInput[];
    skipDuplicates?: boolean;
};
export type SignalementCreateWithoutCibleInput = {
    id?: string;
    motif: string;
    description?: string | null;
    statut?: $Enums.StatutSignalement;
    createdAt?: Date | string;
    traiteLe?: Date | string | null;
    auteur: Prisma.UtilisateurCreateNestedOneWithoutSignalementsEnvoyesInput;
    produit?: Prisma.ProduitCreateNestedOneWithoutSignalementsInput;
    admin?: Prisma.UtilisateurCreateNestedOneWithoutSignalementsTraitesInput;
};
export type SignalementUncheckedCreateWithoutCibleInput = {
    id?: string;
    motif: string;
    description?: string | null;
    statut?: $Enums.StatutSignalement;
    createdAt?: Date | string;
    traiteLe?: Date | string | null;
    auteurId: string;
    produitId?: string | null;
    adminId?: string | null;
};
export type SignalementCreateOrConnectWithoutCibleInput = {
    where: Prisma.SignalementWhereUniqueInput;
    create: Prisma.XOR<Prisma.SignalementCreateWithoutCibleInput, Prisma.SignalementUncheckedCreateWithoutCibleInput>;
};
export type SignalementCreateManyCibleInputEnvelope = {
    data: Prisma.SignalementCreateManyCibleInput | Prisma.SignalementCreateManyCibleInput[];
    skipDuplicates?: boolean;
};
export type SignalementCreateWithoutAdminInput = {
    id?: string;
    motif: string;
    description?: string | null;
    statut?: $Enums.StatutSignalement;
    createdAt?: Date | string;
    traiteLe?: Date | string | null;
    auteur: Prisma.UtilisateurCreateNestedOneWithoutSignalementsEnvoyesInput;
    cible: Prisma.UtilisateurCreateNestedOneWithoutSignalementsRecusInput;
    produit?: Prisma.ProduitCreateNestedOneWithoutSignalementsInput;
};
export type SignalementUncheckedCreateWithoutAdminInput = {
    id?: string;
    motif: string;
    description?: string | null;
    statut?: $Enums.StatutSignalement;
    createdAt?: Date | string;
    traiteLe?: Date | string | null;
    auteurId: string;
    cibleId: string;
    produitId?: string | null;
};
export type SignalementCreateOrConnectWithoutAdminInput = {
    where: Prisma.SignalementWhereUniqueInput;
    create: Prisma.XOR<Prisma.SignalementCreateWithoutAdminInput, Prisma.SignalementUncheckedCreateWithoutAdminInput>;
};
export type SignalementCreateManyAdminInputEnvelope = {
    data: Prisma.SignalementCreateManyAdminInput | Prisma.SignalementCreateManyAdminInput[];
    skipDuplicates?: boolean;
};
export type SignalementUpsertWithWhereUniqueWithoutAuteurInput = {
    where: Prisma.SignalementWhereUniqueInput;
    update: Prisma.XOR<Prisma.SignalementUpdateWithoutAuteurInput, Prisma.SignalementUncheckedUpdateWithoutAuteurInput>;
    create: Prisma.XOR<Prisma.SignalementCreateWithoutAuteurInput, Prisma.SignalementUncheckedCreateWithoutAuteurInput>;
};
export type SignalementUpdateWithWhereUniqueWithoutAuteurInput = {
    where: Prisma.SignalementWhereUniqueInput;
    data: Prisma.XOR<Prisma.SignalementUpdateWithoutAuteurInput, Prisma.SignalementUncheckedUpdateWithoutAuteurInput>;
};
export type SignalementUpdateManyWithWhereWithoutAuteurInput = {
    where: Prisma.SignalementScalarWhereInput;
    data: Prisma.XOR<Prisma.SignalementUpdateManyMutationInput, Prisma.SignalementUncheckedUpdateManyWithoutAuteurInput>;
};
export type SignalementScalarWhereInput = {
    AND?: Prisma.SignalementScalarWhereInput | Prisma.SignalementScalarWhereInput[];
    OR?: Prisma.SignalementScalarWhereInput[];
    NOT?: Prisma.SignalementScalarWhereInput | Prisma.SignalementScalarWhereInput[];
    id?: Prisma.StringFilter<"Signalement"> | string;
    motif?: Prisma.StringFilter<"Signalement"> | string;
    description?: Prisma.StringNullableFilter<"Signalement"> | string | null;
    statut?: Prisma.EnumStatutSignalementFilter<"Signalement"> | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeFilter<"Signalement"> | Date | string;
    traiteLe?: Prisma.DateTimeNullableFilter<"Signalement"> | Date | string | null;
    auteurId?: Prisma.StringFilter<"Signalement"> | string;
    cibleId?: Prisma.StringFilter<"Signalement"> | string;
    produitId?: Prisma.StringNullableFilter<"Signalement"> | string | null;
    adminId?: Prisma.StringNullableFilter<"Signalement"> | string | null;
};
export type SignalementUpsertWithWhereUniqueWithoutCibleInput = {
    where: Prisma.SignalementWhereUniqueInput;
    update: Prisma.XOR<Prisma.SignalementUpdateWithoutCibleInput, Prisma.SignalementUncheckedUpdateWithoutCibleInput>;
    create: Prisma.XOR<Prisma.SignalementCreateWithoutCibleInput, Prisma.SignalementUncheckedCreateWithoutCibleInput>;
};
export type SignalementUpdateWithWhereUniqueWithoutCibleInput = {
    where: Prisma.SignalementWhereUniqueInput;
    data: Prisma.XOR<Prisma.SignalementUpdateWithoutCibleInput, Prisma.SignalementUncheckedUpdateWithoutCibleInput>;
};
export type SignalementUpdateManyWithWhereWithoutCibleInput = {
    where: Prisma.SignalementScalarWhereInput;
    data: Prisma.XOR<Prisma.SignalementUpdateManyMutationInput, Prisma.SignalementUncheckedUpdateManyWithoutCibleInput>;
};
export type SignalementUpsertWithWhereUniqueWithoutAdminInput = {
    where: Prisma.SignalementWhereUniqueInput;
    update: Prisma.XOR<Prisma.SignalementUpdateWithoutAdminInput, Prisma.SignalementUncheckedUpdateWithoutAdminInput>;
    create: Prisma.XOR<Prisma.SignalementCreateWithoutAdminInput, Prisma.SignalementUncheckedCreateWithoutAdminInput>;
};
export type SignalementUpdateWithWhereUniqueWithoutAdminInput = {
    where: Prisma.SignalementWhereUniqueInput;
    data: Prisma.XOR<Prisma.SignalementUpdateWithoutAdminInput, Prisma.SignalementUncheckedUpdateWithoutAdminInput>;
};
export type SignalementUpdateManyWithWhereWithoutAdminInput = {
    where: Prisma.SignalementScalarWhereInput;
    data: Prisma.XOR<Prisma.SignalementUpdateManyMutationInput, Prisma.SignalementUncheckedUpdateManyWithoutAdminInput>;
};
export type SignalementCreateWithoutProduitInput = {
    id?: string;
    motif: string;
    description?: string | null;
    statut?: $Enums.StatutSignalement;
    createdAt?: Date | string;
    traiteLe?: Date | string | null;
    auteur: Prisma.UtilisateurCreateNestedOneWithoutSignalementsEnvoyesInput;
    cible: Prisma.UtilisateurCreateNestedOneWithoutSignalementsRecusInput;
    admin?: Prisma.UtilisateurCreateNestedOneWithoutSignalementsTraitesInput;
};
export type SignalementUncheckedCreateWithoutProduitInput = {
    id?: string;
    motif: string;
    description?: string | null;
    statut?: $Enums.StatutSignalement;
    createdAt?: Date | string;
    traiteLe?: Date | string | null;
    auteurId: string;
    cibleId: string;
    adminId?: string | null;
};
export type SignalementCreateOrConnectWithoutProduitInput = {
    where: Prisma.SignalementWhereUniqueInput;
    create: Prisma.XOR<Prisma.SignalementCreateWithoutProduitInput, Prisma.SignalementUncheckedCreateWithoutProduitInput>;
};
export type SignalementCreateManyProduitInputEnvelope = {
    data: Prisma.SignalementCreateManyProduitInput | Prisma.SignalementCreateManyProduitInput[];
    skipDuplicates?: boolean;
};
export type SignalementUpsertWithWhereUniqueWithoutProduitInput = {
    where: Prisma.SignalementWhereUniqueInput;
    update: Prisma.XOR<Prisma.SignalementUpdateWithoutProduitInput, Prisma.SignalementUncheckedUpdateWithoutProduitInput>;
    create: Prisma.XOR<Prisma.SignalementCreateWithoutProduitInput, Prisma.SignalementUncheckedCreateWithoutProduitInput>;
};
export type SignalementUpdateWithWhereUniqueWithoutProduitInput = {
    where: Prisma.SignalementWhereUniqueInput;
    data: Prisma.XOR<Prisma.SignalementUpdateWithoutProduitInput, Prisma.SignalementUncheckedUpdateWithoutProduitInput>;
};
export type SignalementUpdateManyWithWhereWithoutProduitInput = {
    where: Prisma.SignalementScalarWhereInput;
    data: Prisma.XOR<Prisma.SignalementUpdateManyMutationInput, Prisma.SignalementUncheckedUpdateManyWithoutProduitInput>;
};
export type SignalementCreateManyAuteurInput = {
    id?: string;
    motif: string;
    description?: string | null;
    statut?: $Enums.StatutSignalement;
    createdAt?: Date | string;
    traiteLe?: Date | string | null;
    cibleId: string;
    produitId?: string | null;
    adminId?: string | null;
};
export type SignalementCreateManyCibleInput = {
    id?: string;
    motif: string;
    description?: string | null;
    statut?: $Enums.StatutSignalement;
    createdAt?: Date | string;
    traiteLe?: Date | string | null;
    auteurId: string;
    produitId?: string | null;
    adminId?: string | null;
};
export type SignalementCreateManyAdminInput = {
    id?: string;
    motif: string;
    description?: string | null;
    statut?: $Enums.StatutSignalement;
    createdAt?: Date | string;
    traiteLe?: Date | string | null;
    auteurId: string;
    cibleId: string;
    produitId?: string | null;
};
export type SignalementUpdateWithoutAuteurInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    motif?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    statut?: Prisma.EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    traiteLe?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cible?: Prisma.UtilisateurUpdateOneRequiredWithoutSignalementsRecusNestedInput;
    produit?: Prisma.ProduitUpdateOneWithoutSignalementsNestedInput;
    admin?: Prisma.UtilisateurUpdateOneWithoutSignalementsTraitesNestedInput;
};
export type SignalementUncheckedUpdateWithoutAuteurInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    motif?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    statut?: Prisma.EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    traiteLe?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cibleId?: Prisma.StringFieldUpdateOperationsInput | string;
    produitId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adminId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type SignalementUncheckedUpdateManyWithoutAuteurInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    motif?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    statut?: Prisma.EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    traiteLe?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    cibleId?: Prisma.StringFieldUpdateOperationsInput | string;
    produitId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adminId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type SignalementUpdateWithoutCibleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    motif?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    statut?: Prisma.EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    traiteLe?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    auteur?: Prisma.UtilisateurUpdateOneRequiredWithoutSignalementsEnvoyesNestedInput;
    produit?: Prisma.ProduitUpdateOneWithoutSignalementsNestedInput;
    admin?: Prisma.UtilisateurUpdateOneWithoutSignalementsTraitesNestedInput;
};
export type SignalementUncheckedUpdateWithoutCibleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    motif?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    statut?: Prisma.EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    traiteLe?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    auteurId?: Prisma.StringFieldUpdateOperationsInput | string;
    produitId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adminId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type SignalementUncheckedUpdateManyWithoutCibleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    motif?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    statut?: Prisma.EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    traiteLe?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    auteurId?: Prisma.StringFieldUpdateOperationsInput | string;
    produitId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    adminId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type SignalementUpdateWithoutAdminInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    motif?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    statut?: Prisma.EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    traiteLe?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    auteur?: Prisma.UtilisateurUpdateOneRequiredWithoutSignalementsEnvoyesNestedInput;
    cible?: Prisma.UtilisateurUpdateOneRequiredWithoutSignalementsRecusNestedInput;
    produit?: Prisma.ProduitUpdateOneWithoutSignalementsNestedInput;
};
export type SignalementUncheckedUpdateWithoutAdminInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    motif?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    statut?: Prisma.EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    traiteLe?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    auteurId?: Prisma.StringFieldUpdateOperationsInput | string;
    cibleId?: Prisma.StringFieldUpdateOperationsInput | string;
    produitId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type SignalementUncheckedUpdateManyWithoutAdminInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    motif?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    statut?: Prisma.EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    traiteLe?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    auteurId?: Prisma.StringFieldUpdateOperationsInput | string;
    cibleId?: Prisma.StringFieldUpdateOperationsInput | string;
    produitId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type SignalementCreateManyProduitInput = {
    id?: string;
    motif: string;
    description?: string | null;
    statut?: $Enums.StatutSignalement;
    createdAt?: Date | string;
    traiteLe?: Date | string | null;
    auteurId: string;
    cibleId: string;
    adminId?: string | null;
};
export type SignalementUpdateWithoutProduitInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    motif?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    statut?: Prisma.EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    traiteLe?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    auteur?: Prisma.UtilisateurUpdateOneRequiredWithoutSignalementsEnvoyesNestedInput;
    cible?: Prisma.UtilisateurUpdateOneRequiredWithoutSignalementsRecusNestedInput;
    admin?: Prisma.UtilisateurUpdateOneWithoutSignalementsTraitesNestedInput;
};
export type SignalementUncheckedUpdateWithoutProduitInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    motif?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    statut?: Prisma.EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    traiteLe?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    auteurId?: Prisma.StringFieldUpdateOperationsInput | string;
    cibleId?: Prisma.StringFieldUpdateOperationsInput | string;
    adminId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type SignalementUncheckedUpdateManyWithoutProduitInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    motif?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    statut?: Prisma.EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    traiteLe?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    auteurId?: Prisma.StringFieldUpdateOperationsInput | string;
    cibleId?: Prisma.StringFieldUpdateOperationsInput | string;
    adminId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type SignalementSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    motif?: boolean;
    description?: boolean;
    statut?: boolean;
    createdAt?: boolean;
    traiteLe?: boolean;
    auteurId?: boolean;
    cibleId?: boolean;
    produitId?: boolean;
    adminId?: boolean;
    auteur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    cible?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    produit?: boolean | Prisma.Signalement$produitArgs<ExtArgs>;
    admin?: boolean | Prisma.Signalement$adminArgs<ExtArgs>;
}, ExtArgs["result"]["signalement"]>;
export type SignalementSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    motif?: boolean;
    description?: boolean;
    statut?: boolean;
    createdAt?: boolean;
    traiteLe?: boolean;
    auteurId?: boolean;
    cibleId?: boolean;
    produitId?: boolean;
    adminId?: boolean;
    auteur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    cible?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    produit?: boolean | Prisma.Signalement$produitArgs<ExtArgs>;
    admin?: boolean | Prisma.Signalement$adminArgs<ExtArgs>;
}, ExtArgs["result"]["signalement"]>;
export type SignalementSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    motif?: boolean;
    description?: boolean;
    statut?: boolean;
    createdAt?: boolean;
    traiteLe?: boolean;
    auteurId?: boolean;
    cibleId?: boolean;
    produitId?: boolean;
    adminId?: boolean;
    auteur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    cible?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    produit?: boolean | Prisma.Signalement$produitArgs<ExtArgs>;
    admin?: boolean | Prisma.Signalement$adminArgs<ExtArgs>;
}, ExtArgs["result"]["signalement"]>;
export type SignalementSelectScalar = {
    id?: boolean;
    motif?: boolean;
    description?: boolean;
    statut?: boolean;
    createdAt?: boolean;
    traiteLe?: boolean;
    auteurId?: boolean;
    cibleId?: boolean;
    produitId?: boolean;
    adminId?: boolean;
};
export type SignalementOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "motif" | "description" | "statut" | "createdAt" | "traiteLe" | "auteurId" | "cibleId" | "produitId" | "adminId", ExtArgs["result"]["signalement"]>;
export type SignalementInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    auteur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    cible?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    produit?: boolean | Prisma.Signalement$produitArgs<ExtArgs>;
    admin?: boolean | Prisma.Signalement$adminArgs<ExtArgs>;
};
export type SignalementIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    auteur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    cible?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    produit?: boolean | Prisma.Signalement$produitArgs<ExtArgs>;
    admin?: boolean | Prisma.Signalement$adminArgs<ExtArgs>;
};
export type SignalementIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    auteur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    cible?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    produit?: boolean | Prisma.Signalement$produitArgs<ExtArgs>;
    admin?: boolean | Prisma.Signalement$adminArgs<ExtArgs>;
};
export type $SignalementPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Signalement";
    objects: {
        auteur: Prisma.$UtilisateurPayload<ExtArgs>;
        cible: Prisma.$UtilisateurPayload<ExtArgs>;
        produit: Prisma.$ProduitPayload<ExtArgs> | null;
        admin: Prisma.$UtilisateurPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        motif: string;
        description: string | null;
        statut: $Enums.StatutSignalement;
        createdAt: Date;
        traiteLe: Date | null;
        auteurId: string;
        cibleId: string;
        produitId: string | null;
        adminId: string | null;
    }, ExtArgs["result"]["signalement"]>;
    composites: {};
};
export type SignalementGetPayload<S extends boolean | null | undefined | SignalementDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SignalementPayload, S>;
export type SignalementCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SignalementFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SignalementCountAggregateInputType | true;
};
export interface SignalementDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Signalement'];
        meta: {
            name: 'Signalement';
        };
    };
    /**
     * Find zero or one Signalement that matches the filter.
     * @param {SignalementFindUniqueArgs} args - Arguments to find a Signalement
     * @example
     * // Get one Signalement
     * const signalement = await prisma.signalement.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SignalementFindUniqueArgs>(args: Prisma.SelectSubset<T, SignalementFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SignalementClient<runtime.Types.Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Signalement that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SignalementFindUniqueOrThrowArgs} args - Arguments to find a Signalement
     * @example
     * // Get one Signalement
     * const signalement = await prisma.signalement.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SignalementFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SignalementFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SignalementClient<runtime.Types.Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Signalement that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignalementFindFirstArgs} args - Arguments to find a Signalement
     * @example
     * // Get one Signalement
     * const signalement = await prisma.signalement.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SignalementFindFirstArgs>(args?: Prisma.SelectSubset<T, SignalementFindFirstArgs<ExtArgs>>): Prisma.Prisma__SignalementClient<runtime.Types.Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Signalement that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignalementFindFirstOrThrowArgs} args - Arguments to find a Signalement
     * @example
     * // Get one Signalement
     * const signalement = await prisma.signalement.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SignalementFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SignalementFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SignalementClient<runtime.Types.Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Signalements that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignalementFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Signalements
     * const signalements = await prisma.signalement.findMany()
     *
     * // Get first 10 Signalements
     * const signalements = await prisma.signalement.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const signalementWithIdOnly = await prisma.signalement.findMany({ select: { id: true } })
     *
     */
    findMany<T extends SignalementFindManyArgs>(args?: Prisma.SelectSubset<T, SignalementFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Signalement.
     * @param {SignalementCreateArgs} args - Arguments to create a Signalement.
     * @example
     * // Create one Signalement
     * const Signalement = await prisma.signalement.create({
     *   data: {
     *     // ... data to create a Signalement
     *   }
     * })
     *
     */
    create<T extends SignalementCreateArgs>(args: Prisma.SelectSubset<T, SignalementCreateArgs<ExtArgs>>): Prisma.Prisma__SignalementClient<runtime.Types.Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Signalements.
     * @param {SignalementCreateManyArgs} args - Arguments to create many Signalements.
     * @example
     * // Create many Signalements
     * const signalement = await prisma.signalement.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends SignalementCreateManyArgs>(args?: Prisma.SelectSubset<T, SignalementCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Signalements and returns the data saved in the database.
     * @param {SignalementCreateManyAndReturnArgs} args - Arguments to create many Signalements.
     * @example
     * // Create many Signalements
     * const signalement = await prisma.signalement.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Signalements and only return the `id`
     * const signalementWithIdOnly = await prisma.signalement.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends SignalementCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SignalementCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Signalement.
     * @param {SignalementDeleteArgs} args - Arguments to delete one Signalement.
     * @example
     * // Delete one Signalement
     * const Signalement = await prisma.signalement.delete({
     *   where: {
     *     // ... filter to delete one Signalement
     *   }
     * })
     *
     */
    delete<T extends SignalementDeleteArgs>(args: Prisma.SelectSubset<T, SignalementDeleteArgs<ExtArgs>>): Prisma.Prisma__SignalementClient<runtime.Types.Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Signalement.
     * @param {SignalementUpdateArgs} args - Arguments to update one Signalement.
     * @example
     * // Update one Signalement
     * const signalement = await prisma.signalement.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends SignalementUpdateArgs>(args: Prisma.SelectSubset<T, SignalementUpdateArgs<ExtArgs>>): Prisma.Prisma__SignalementClient<runtime.Types.Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Signalements.
     * @param {SignalementDeleteManyArgs} args - Arguments to filter Signalements to delete.
     * @example
     * // Delete a few Signalements
     * const { count } = await prisma.signalement.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends SignalementDeleteManyArgs>(args?: Prisma.SelectSubset<T, SignalementDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Signalements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignalementUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Signalements
     * const signalement = await prisma.signalement.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends SignalementUpdateManyArgs>(args: Prisma.SelectSubset<T, SignalementUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Signalements and returns the data updated in the database.
     * @param {SignalementUpdateManyAndReturnArgs} args - Arguments to update many Signalements.
     * @example
     * // Update many Signalements
     * const signalement = await prisma.signalement.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Signalements and only return the `id`
     * const signalementWithIdOnly = await prisma.signalement.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends SignalementUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SignalementUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Signalement.
     * @param {SignalementUpsertArgs} args - Arguments to update or create a Signalement.
     * @example
     * // Update or create a Signalement
     * const signalement = await prisma.signalement.upsert({
     *   create: {
     *     // ... data to create a Signalement
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Signalement we want to update
     *   }
     * })
     */
    upsert<T extends SignalementUpsertArgs>(args: Prisma.SelectSubset<T, SignalementUpsertArgs<ExtArgs>>): Prisma.Prisma__SignalementClient<runtime.Types.Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Signalements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignalementCountArgs} args - Arguments to filter Signalements to count.
     * @example
     * // Count the number of Signalements
     * const count = await prisma.signalement.count({
     *   where: {
     *     // ... the filter for the Signalements we want to count
     *   }
     * })
    **/
    count<T extends SignalementCountArgs>(args?: Prisma.Subset<T, SignalementCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SignalementCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Signalement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignalementAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SignalementAggregateArgs>(args: Prisma.Subset<T, SignalementAggregateArgs>): Prisma.PrismaPromise<GetSignalementAggregateType<T>>;
    /**
     * Group by Signalement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignalementGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends SignalementGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SignalementGroupByArgs['orderBy'];
    } : {
        orderBy?: SignalementGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SignalementGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSignalementGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Signalement model
     */
    readonly fields: SignalementFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Signalement.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__SignalementClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    auteur<T extends Prisma.UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UtilisateurDefaultArgs<ExtArgs>>): Prisma.Prisma__UtilisateurClient<runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    cible<T extends Prisma.UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UtilisateurDefaultArgs<ExtArgs>>): Prisma.Prisma__UtilisateurClient<runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    produit<T extends Prisma.Signalement$produitArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Signalement$produitArgs<ExtArgs>>): Prisma.Prisma__ProduitClient<runtime.Types.Result.GetResult<Prisma.$ProduitPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    admin<T extends Prisma.Signalement$adminArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Signalement$adminArgs<ExtArgs>>): Prisma.Prisma__UtilisateurClient<runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the Signalement model
 */
export interface SignalementFieldRefs {
    readonly id: Prisma.FieldRef<"Signalement", 'String'>;
    readonly motif: Prisma.FieldRef<"Signalement", 'String'>;
    readonly description: Prisma.FieldRef<"Signalement", 'String'>;
    readonly statut: Prisma.FieldRef<"Signalement", 'StatutSignalement'>;
    readonly createdAt: Prisma.FieldRef<"Signalement", 'DateTime'>;
    readonly traiteLe: Prisma.FieldRef<"Signalement", 'DateTime'>;
    readonly auteurId: Prisma.FieldRef<"Signalement", 'String'>;
    readonly cibleId: Prisma.FieldRef<"Signalement", 'String'>;
    readonly produitId: Prisma.FieldRef<"Signalement", 'String'>;
    readonly adminId: Prisma.FieldRef<"Signalement", 'String'>;
}
/**
 * Signalement findUnique
 */
export type SignalementFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: Prisma.SignalementSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Signalement
     */
    omit?: Prisma.SignalementOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SignalementInclude<ExtArgs> | null;
    /**
     * Filter, which Signalement to fetch.
     */
    where: Prisma.SignalementWhereUniqueInput;
};
/**
 * Signalement findUniqueOrThrow
 */
export type SignalementFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: Prisma.SignalementSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Signalement
     */
    omit?: Prisma.SignalementOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SignalementInclude<ExtArgs> | null;
    /**
     * Filter, which Signalement to fetch.
     */
    where: Prisma.SignalementWhereUniqueInput;
};
/**
 * Signalement findFirst
 */
export type SignalementFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: Prisma.SignalementSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Signalement
     */
    omit?: Prisma.SignalementOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SignalementInclude<ExtArgs> | null;
    /**
     * Filter, which Signalement to fetch.
     */
    where?: Prisma.SignalementWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Signalements to fetch.
     */
    orderBy?: Prisma.SignalementOrderByWithRelationInput | Prisma.SignalementOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Signalements.
     */
    cursor?: Prisma.SignalementWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Signalements from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Signalements.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Signalements.
     */
    distinct?: Prisma.SignalementScalarFieldEnum | Prisma.SignalementScalarFieldEnum[];
};
/**
 * Signalement findFirstOrThrow
 */
export type SignalementFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: Prisma.SignalementSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Signalement
     */
    omit?: Prisma.SignalementOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SignalementInclude<ExtArgs> | null;
    /**
     * Filter, which Signalement to fetch.
     */
    where?: Prisma.SignalementWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Signalements to fetch.
     */
    orderBy?: Prisma.SignalementOrderByWithRelationInput | Prisma.SignalementOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Signalements.
     */
    cursor?: Prisma.SignalementWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Signalements from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Signalements.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Signalements.
     */
    distinct?: Prisma.SignalementScalarFieldEnum | Prisma.SignalementScalarFieldEnum[];
};
/**
 * Signalement findMany
 */
export type SignalementFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: Prisma.SignalementSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Signalement
     */
    omit?: Prisma.SignalementOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SignalementInclude<ExtArgs> | null;
    /**
     * Filter, which Signalements to fetch.
     */
    where?: Prisma.SignalementWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Signalements to fetch.
     */
    orderBy?: Prisma.SignalementOrderByWithRelationInput | Prisma.SignalementOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Signalements.
     */
    cursor?: Prisma.SignalementWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Signalements from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Signalements.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Signalements.
     */
    distinct?: Prisma.SignalementScalarFieldEnum | Prisma.SignalementScalarFieldEnum[];
};
/**
 * Signalement create
 */
export type SignalementCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: Prisma.SignalementSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Signalement
     */
    omit?: Prisma.SignalementOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SignalementInclude<ExtArgs> | null;
    /**
     * The data needed to create a Signalement.
     */
    data: Prisma.XOR<Prisma.SignalementCreateInput, Prisma.SignalementUncheckedCreateInput>;
};
/**
 * Signalement createMany
 */
export type SignalementCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Signalements.
     */
    data: Prisma.SignalementCreateManyInput | Prisma.SignalementCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Signalement createManyAndReturn
 */
export type SignalementCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: Prisma.SignalementSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Signalement
     */
    omit?: Prisma.SignalementOmit<ExtArgs> | null;
    /**
     * The data used to create many Signalements.
     */
    data: Prisma.SignalementCreateManyInput | Prisma.SignalementCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SignalementIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * Signalement update
 */
export type SignalementUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: Prisma.SignalementSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Signalement
     */
    omit?: Prisma.SignalementOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SignalementInclude<ExtArgs> | null;
    /**
     * The data needed to update a Signalement.
     */
    data: Prisma.XOR<Prisma.SignalementUpdateInput, Prisma.SignalementUncheckedUpdateInput>;
    /**
     * Choose, which Signalement to update.
     */
    where: Prisma.SignalementWhereUniqueInput;
};
/**
 * Signalement updateMany
 */
export type SignalementUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Signalements.
     */
    data: Prisma.XOR<Prisma.SignalementUpdateManyMutationInput, Prisma.SignalementUncheckedUpdateManyInput>;
    /**
     * Filter which Signalements to update
     */
    where?: Prisma.SignalementWhereInput;
    /**
     * Limit how many Signalements to update.
     */
    limit?: number;
};
/**
 * Signalement updateManyAndReturn
 */
export type SignalementUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: Prisma.SignalementSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Signalement
     */
    omit?: Prisma.SignalementOmit<ExtArgs> | null;
    /**
     * The data used to update Signalements.
     */
    data: Prisma.XOR<Prisma.SignalementUpdateManyMutationInput, Prisma.SignalementUncheckedUpdateManyInput>;
    /**
     * Filter which Signalements to update
     */
    where?: Prisma.SignalementWhereInput;
    /**
     * Limit how many Signalements to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SignalementIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * Signalement upsert
 */
export type SignalementUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: Prisma.SignalementSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Signalement
     */
    omit?: Prisma.SignalementOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SignalementInclude<ExtArgs> | null;
    /**
     * The filter to search for the Signalement to update in case it exists.
     */
    where: Prisma.SignalementWhereUniqueInput;
    /**
     * In case the Signalement found by the `where` argument doesn't exist, create a new Signalement with this data.
     */
    create: Prisma.XOR<Prisma.SignalementCreateInput, Prisma.SignalementUncheckedCreateInput>;
    /**
     * In case the Signalement was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.SignalementUpdateInput, Prisma.SignalementUncheckedUpdateInput>;
};
/**
 * Signalement delete
 */
export type SignalementDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: Prisma.SignalementSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Signalement
     */
    omit?: Prisma.SignalementOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SignalementInclude<ExtArgs> | null;
    /**
     * Filter which Signalement to delete.
     */
    where: Prisma.SignalementWhereUniqueInput;
};
/**
 * Signalement deleteMany
 */
export type SignalementDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Signalements to delete
     */
    where?: Prisma.SignalementWhereInput;
    /**
     * Limit how many Signalements to delete.
     */
    limit?: number;
};
/**
 * Signalement.produit
 */
export type Signalement$produitArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Produit
     */
    select?: Prisma.ProduitSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Produit
     */
    omit?: Prisma.ProduitOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ProduitInclude<ExtArgs> | null;
    where?: Prisma.ProduitWhereInput;
};
/**
 * Signalement.admin
 */
export type Signalement$adminArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: Prisma.UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: Prisma.UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UtilisateurInclude<ExtArgs> | null;
    where?: Prisma.UtilisateurWhereInput;
};
/**
 * Signalement without action
 */
export type SignalementDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: Prisma.SignalementSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Signalement
     */
    omit?: Prisma.SignalementOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.SignalementInclude<ExtArgs> | null;
};
//# sourceMappingURL=Signalement.d.ts.map