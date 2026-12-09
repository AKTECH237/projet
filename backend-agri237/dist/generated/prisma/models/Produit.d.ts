import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model Produit
 *
 */
export type ProduitModel = runtime.Types.Result.DefaultSelection<Prisma.$ProduitPayload>;
export type AggregateProduit = {
    _count: ProduitCountAggregateOutputType | null;
    _avg: ProduitAvgAggregateOutputType | null;
    _sum: ProduitSumAggregateOutputType | null;
    _min: ProduitMinAggregateOutputType | null;
    _max: ProduitMaxAggregateOutputType | null;
};
export type ProduitAvgAggregateOutputType = {
    prix: runtime.Decimal | null;
};
export type ProduitSumAggregateOutputType = {
    prix: runtime.Decimal | null;
};
export type ProduitMinAggregateOutputType = {
    id: string | null;
    nom: string | null;
    description: string | null;
    prix: runtime.Decimal | null;
    unite: string | null;
    localisation: string | null;
    estDisponible: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    vendeurId: string | null;
    categorieId: string | null;
};
export type ProduitMaxAggregateOutputType = {
    id: string | null;
    nom: string | null;
    description: string | null;
    prix: runtime.Decimal | null;
    unite: string | null;
    localisation: string | null;
    estDisponible: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    vendeurId: string | null;
    categorieId: string | null;
};
export type ProduitCountAggregateOutputType = {
    id: number;
    nom: number;
    description: number;
    prix: number;
    unite: number;
    localisation: number;
    estDisponible: number;
    createdAt: number;
    updatedAt: number;
    vendeurId: number;
    categorieId: number;
    _all: number;
};
export type ProduitAvgAggregateInputType = {
    prix?: true;
};
export type ProduitSumAggregateInputType = {
    prix?: true;
};
export type ProduitMinAggregateInputType = {
    id?: true;
    nom?: true;
    description?: true;
    prix?: true;
    unite?: true;
    localisation?: true;
    estDisponible?: true;
    createdAt?: true;
    updatedAt?: true;
    vendeurId?: true;
    categorieId?: true;
};
export type ProduitMaxAggregateInputType = {
    id?: true;
    nom?: true;
    description?: true;
    prix?: true;
    unite?: true;
    localisation?: true;
    estDisponible?: true;
    createdAt?: true;
    updatedAt?: true;
    vendeurId?: true;
    categorieId?: true;
};
export type ProduitCountAggregateInputType = {
    id?: true;
    nom?: true;
    description?: true;
    prix?: true;
    unite?: true;
    localisation?: true;
    estDisponible?: true;
    createdAt?: true;
    updatedAt?: true;
    vendeurId?: true;
    categorieId?: true;
    _all?: true;
};
export type ProduitAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Produit to aggregate.
     */
    where?: Prisma.ProduitWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Produits to fetch.
     */
    orderBy?: Prisma.ProduitOrderByWithRelationInput | Prisma.ProduitOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.ProduitWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Produits from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Produits.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Produits
    **/
    _count?: true | ProduitCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: ProduitAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: ProduitSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: ProduitMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: ProduitMaxAggregateInputType;
};
export type GetProduitAggregateType<T extends ProduitAggregateArgs> = {
    [P in keyof T & keyof AggregateProduit]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateProduit[P]> : Prisma.GetScalarType<T[P], AggregateProduit[P]>;
};
export type ProduitGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProduitWhereInput;
    orderBy?: Prisma.ProduitOrderByWithAggregationInput | Prisma.ProduitOrderByWithAggregationInput[];
    by: Prisma.ProduitScalarFieldEnum[] | Prisma.ProduitScalarFieldEnum;
    having?: Prisma.ProduitScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ProduitCountAggregateInputType | true;
    _avg?: ProduitAvgAggregateInputType;
    _sum?: ProduitSumAggregateInputType;
    _min?: ProduitMinAggregateInputType;
    _max?: ProduitMaxAggregateInputType;
};
export type ProduitGroupByOutputType = {
    id: string;
    nom: string;
    description: string;
    prix: runtime.Decimal;
    unite: string;
    localisation: string | null;
    estDisponible: boolean;
    createdAt: Date;
    updatedAt: Date;
    vendeurId: string;
    categorieId: string;
    _count: ProduitCountAggregateOutputType | null;
    _avg: ProduitAvgAggregateOutputType | null;
    _sum: ProduitSumAggregateOutputType | null;
    _min: ProduitMinAggregateOutputType | null;
    _max: ProduitMaxAggregateOutputType | null;
};
export type GetProduitGroupByPayload<T extends ProduitGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ProduitGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ProduitGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ProduitGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ProduitGroupByOutputType[P]>;
}>>;
export type ProduitWhereInput = {
    AND?: Prisma.ProduitWhereInput | Prisma.ProduitWhereInput[];
    OR?: Prisma.ProduitWhereInput[];
    NOT?: Prisma.ProduitWhereInput | Prisma.ProduitWhereInput[];
    id?: Prisma.StringFilter<"Produit"> | string;
    nom?: Prisma.StringFilter<"Produit"> | string;
    description?: Prisma.StringFilter<"Produit"> | string;
    prix?: Prisma.DecimalFilter<"Produit"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFilter<"Produit"> | string;
    localisation?: Prisma.StringNullableFilter<"Produit"> | string | null;
    estDisponible?: Prisma.BoolFilter<"Produit"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Produit"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Produit"> | Date | string;
    vendeurId?: Prisma.StringFilter<"Produit"> | string;
    categorieId?: Prisma.StringFilter<"Produit"> | string;
    vendeur?: Prisma.XOR<Prisma.UtilisateurScalarRelationFilter, Prisma.UtilisateurWhereInput>;
    categorie?: Prisma.XOR<Prisma.CategorieScalarRelationFilter, Prisma.CategorieWhereInput>;
    photos?: Prisma.PhotoProduitListRelationFilter;
    conversations?: Prisma.ConversationListRelationFilter;
    historiques?: Prisma.HistoriqueListRelationFilter;
    recettes?: Prisma.RecetteListRelationFilter;
    signalements?: Prisma.SignalementListRelationFilter;
};
export type ProduitOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    nom?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    prix?: Prisma.SortOrder;
    unite?: Prisma.SortOrder;
    localisation?: Prisma.SortOrderInput | Prisma.SortOrder;
    estDisponible?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    vendeurId?: Prisma.SortOrder;
    categorieId?: Prisma.SortOrder;
    vendeur?: Prisma.UtilisateurOrderByWithRelationInput;
    categorie?: Prisma.CategorieOrderByWithRelationInput;
    photos?: Prisma.PhotoProduitOrderByRelationAggregateInput;
    conversations?: Prisma.ConversationOrderByRelationAggregateInput;
    historiques?: Prisma.HistoriqueOrderByRelationAggregateInput;
    recettes?: Prisma.RecetteOrderByRelationAggregateInput;
    signalements?: Prisma.SignalementOrderByRelationAggregateInput;
};
export type ProduitWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.ProduitWhereInput | Prisma.ProduitWhereInput[];
    OR?: Prisma.ProduitWhereInput[];
    NOT?: Prisma.ProduitWhereInput | Prisma.ProduitWhereInput[];
    nom?: Prisma.StringFilter<"Produit"> | string;
    description?: Prisma.StringFilter<"Produit"> | string;
    prix?: Prisma.DecimalFilter<"Produit"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFilter<"Produit"> | string;
    localisation?: Prisma.StringNullableFilter<"Produit"> | string | null;
    estDisponible?: Prisma.BoolFilter<"Produit"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Produit"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Produit"> | Date | string;
    vendeurId?: Prisma.StringFilter<"Produit"> | string;
    categorieId?: Prisma.StringFilter<"Produit"> | string;
    vendeur?: Prisma.XOR<Prisma.UtilisateurScalarRelationFilter, Prisma.UtilisateurWhereInput>;
    categorie?: Prisma.XOR<Prisma.CategorieScalarRelationFilter, Prisma.CategorieWhereInput>;
    photos?: Prisma.PhotoProduitListRelationFilter;
    conversations?: Prisma.ConversationListRelationFilter;
    historiques?: Prisma.HistoriqueListRelationFilter;
    recettes?: Prisma.RecetteListRelationFilter;
    signalements?: Prisma.SignalementListRelationFilter;
}, "id">;
export type ProduitOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    nom?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    prix?: Prisma.SortOrder;
    unite?: Prisma.SortOrder;
    localisation?: Prisma.SortOrderInput | Prisma.SortOrder;
    estDisponible?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    vendeurId?: Prisma.SortOrder;
    categorieId?: Prisma.SortOrder;
    _count?: Prisma.ProduitCountOrderByAggregateInput;
    _avg?: Prisma.ProduitAvgOrderByAggregateInput;
    _max?: Prisma.ProduitMaxOrderByAggregateInput;
    _min?: Prisma.ProduitMinOrderByAggregateInput;
    _sum?: Prisma.ProduitSumOrderByAggregateInput;
};
export type ProduitScalarWhereWithAggregatesInput = {
    AND?: Prisma.ProduitScalarWhereWithAggregatesInput | Prisma.ProduitScalarWhereWithAggregatesInput[];
    OR?: Prisma.ProduitScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ProduitScalarWhereWithAggregatesInput | Prisma.ProduitScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Produit"> | string;
    nom?: Prisma.StringWithAggregatesFilter<"Produit"> | string;
    description?: Prisma.StringWithAggregatesFilter<"Produit"> | string;
    prix?: Prisma.DecimalWithAggregatesFilter<"Produit"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringWithAggregatesFilter<"Produit"> | string;
    localisation?: Prisma.StringNullableWithAggregatesFilter<"Produit"> | string | null;
    estDisponible?: Prisma.BoolWithAggregatesFilter<"Produit"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Produit"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Produit"> | Date | string;
    vendeurId?: Prisma.StringWithAggregatesFilter<"Produit"> | string;
    categorieId?: Prisma.StringWithAggregatesFilter<"Produit"> | string;
};
export type ProduitCreateInput = {
    id?: string;
    nom: string;
    description: string;
    prix: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: string;
    localisation?: string | null;
    estDisponible?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vendeur: Prisma.UtilisateurCreateNestedOneWithoutProduitsInput;
    categorie: Prisma.CategorieCreateNestedOneWithoutProduitsInput;
    photos?: Prisma.PhotoProduitCreateNestedManyWithoutProduitInput;
    conversations?: Prisma.ConversationCreateNestedManyWithoutProduitInput;
    historiques?: Prisma.HistoriqueCreateNestedManyWithoutProduitInput;
    recettes?: Prisma.RecetteCreateNestedManyWithoutProduitInput;
    signalements?: Prisma.SignalementCreateNestedManyWithoutProduitInput;
};
export type ProduitUncheckedCreateInput = {
    id?: string;
    nom: string;
    description: string;
    prix: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: string;
    localisation?: string | null;
    estDisponible?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vendeurId: string;
    categorieId: string;
    photos?: Prisma.PhotoProduitUncheckedCreateNestedManyWithoutProduitInput;
    conversations?: Prisma.ConversationUncheckedCreateNestedManyWithoutProduitInput;
    historiques?: Prisma.HistoriqueUncheckedCreateNestedManyWithoutProduitInput;
    recettes?: Prisma.RecetteUncheckedCreateNestedManyWithoutProduitInput;
    signalements?: Prisma.SignalementUncheckedCreateNestedManyWithoutProduitInput;
};
export type ProduitUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vendeur?: Prisma.UtilisateurUpdateOneRequiredWithoutProduitsNestedInput;
    categorie?: Prisma.CategorieUpdateOneRequiredWithoutProduitsNestedInput;
    photos?: Prisma.PhotoProduitUpdateManyWithoutProduitNestedInput;
    conversations?: Prisma.ConversationUpdateManyWithoutProduitNestedInput;
    historiques?: Prisma.HistoriqueUpdateManyWithoutProduitNestedInput;
    recettes?: Prisma.RecetteUpdateManyWithoutProduitNestedInput;
    signalements?: Prisma.SignalementUpdateManyWithoutProduitNestedInput;
};
export type ProduitUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vendeurId?: Prisma.StringFieldUpdateOperationsInput | string;
    categorieId?: Prisma.StringFieldUpdateOperationsInput | string;
    photos?: Prisma.PhotoProduitUncheckedUpdateManyWithoutProduitNestedInput;
    conversations?: Prisma.ConversationUncheckedUpdateManyWithoutProduitNestedInput;
    historiques?: Prisma.HistoriqueUncheckedUpdateManyWithoutProduitNestedInput;
    recettes?: Prisma.RecetteUncheckedUpdateManyWithoutProduitNestedInput;
    signalements?: Prisma.SignalementUncheckedUpdateManyWithoutProduitNestedInput;
};
export type ProduitCreateManyInput = {
    id?: string;
    nom: string;
    description: string;
    prix: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: string;
    localisation?: string | null;
    estDisponible?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vendeurId: string;
    categorieId: string;
};
export type ProduitUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProduitUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vendeurId?: Prisma.StringFieldUpdateOperationsInput | string;
    categorieId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ProduitListRelationFilter = {
    every?: Prisma.ProduitWhereInput;
    some?: Prisma.ProduitWhereInput;
    none?: Prisma.ProduitWhereInput;
};
export type ProduitOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ProduitCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nom?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    prix?: Prisma.SortOrder;
    unite?: Prisma.SortOrder;
    localisation?: Prisma.SortOrder;
    estDisponible?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    vendeurId?: Prisma.SortOrder;
    categorieId?: Prisma.SortOrder;
};
export type ProduitAvgOrderByAggregateInput = {
    prix?: Prisma.SortOrder;
};
export type ProduitMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nom?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    prix?: Prisma.SortOrder;
    unite?: Prisma.SortOrder;
    localisation?: Prisma.SortOrder;
    estDisponible?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    vendeurId?: Prisma.SortOrder;
    categorieId?: Prisma.SortOrder;
};
export type ProduitMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nom?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    prix?: Prisma.SortOrder;
    unite?: Prisma.SortOrder;
    localisation?: Prisma.SortOrder;
    estDisponible?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    vendeurId?: Prisma.SortOrder;
    categorieId?: Prisma.SortOrder;
};
export type ProduitSumOrderByAggregateInput = {
    prix?: Prisma.SortOrder;
};
export type ProduitScalarRelationFilter = {
    is?: Prisma.ProduitWhereInput;
    isNot?: Prisma.ProduitWhereInput;
};
export type ProduitNullableScalarRelationFilter = {
    is?: Prisma.ProduitWhereInput | null;
    isNot?: Prisma.ProduitWhereInput | null;
};
export type ProduitCreateNestedManyWithoutVendeurInput = {
    create?: Prisma.XOR<Prisma.ProduitCreateWithoutVendeurInput, Prisma.ProduitUncheckedCreateWithoutVendeurInput> | Prisma.ProduitCreateWithoutVendeurInput[] | Prisma.ProduitUncheckedCreateWithoutVendeurInput[];
    connectOrCreate?: Prisma.ProduitCreateOrConnectWithoutVendeurInput | Prisma.ProduitCreateOrConnectWithoutVendeurInput[];
    createMany?: Prisma.ProduitCreateManyVendeurInputEnvelope;
    connect?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
};
export type ProduitUncheckedCreateNestedManyWithoutVendeurInput = {
    create?: Prisma.XOR<Prisma.ProduitCreateWithoutVendeurInput, Prisma.ProduitUncheckedCreateWithoutVendeurInput> | Prisma.ProduitCreateWithoutVendeurInput[] | Prisma.ProduitUncheckedCreateWithoutVendeurInput[];
    connectOrCreate?: Prisma.ProduitCreateOrConnectWithoutVendeurInput | Prisma.ProduitCreateOrConnectWithoutVendeurInput[];
    createMany?: Prisma.ProduitCreateManyVendeurInputEnvelope;
    connect?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
};
export type ProduitUpdateManyWithoutVendeurNestedInput = {
    create?: Prisma.XOR<Prisma.ProduitCreateWithoutVendeurInput, Prisma.ProduitUncheckedCreateWithoutVendeurInput> | Prisma.ProduitCreateWithoutVendeurInput[] | Prisma.ProduitUncheckedCreateWithoutVendeurInput[];
    connectOrCreate?: Prisma.ProduitCreateOrConnectWithoutVendeurInput | Prisma.ProduitCreateOrConnectWithoutVendeurInput[];
    upsert?: Prisma.ProduitUpsertWithWhereUniqueWithoutVendeurInput | Prisma.ProduitUpsertWithWhereUniqueWithoutVendeurInput[];
    createMany?: Prisma.ProduitCreateManyVendeurInputEnvelope;
    set?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
    disconnect?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
    delete?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
    connect?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
    update?: Prisma.ProduitUpdateWithWhereUniqueWithoutVendeurInput | Prisma.ProduitUpdateWithWhereUniqueWithoutVendeurInput[];
    updateMany?: Prisma.ProduitUpdateManyWithWhereWithoutVendeurInput | Prisma.ProduitUpdateManyWithWhereWithoutVendeurInput[];
    deleteMany?: Prisma.ProduitScalarWhereInput | Prisma.ProduitScalarWhereInput[];
};
export type ProduitUncheckedUpdateManyWithoutVendeurNestedInput = {
    create?: Prisma.XOR<Prisma.ProduitCreateWithoutVendeurInput, Prisma.ProduitUncheckedCreateWithoutVendeurInput> | Prisma.ProduitCreateWithoutVendeurInput[] | Prisma.ProduitUncheckedCreateWithoutVendeurInput[];
    connectOrCreate?: Prisma.ProduitCreateOrConnectWithoutVendeurInput | Prisma.ProduitCreateOrConnectWithoutVendeurInput[];
    upsert?: Prisma.ProduitUpsertWithWhereUniqueWithoutVendeurInput | Prisma.ProduitUpsertWithWhereUniqueWithoutVendeurInput[];
    createMany?: Prisma.ProduitCreateManyVendeurInputEnvelope;
    set?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
    disconnect?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
    delete?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
    connect?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
    update?: Prisma.ProduitUpdateWithWhereUniqueWithoutVendeurInput | Prisma.ProduitUpdateWithWhereUniqueWithoutVendeurInput[];
    updateMany?: Prisma.ProduitUpdateManyWithWhereWithoutVendeurInput | Prisma.ProduitUpdateManyWithWhereWithoutVendeurInput[];
    deleteMany?: Prisma.ProduitScalarWhereInput | Prisma.ProduitScalarWhereInput[];
};
export type ProduitCreateNestedManyWithoutCategorieInput = {
    create?: Prisma.XOR<Prisma.ProduitCreateWithoutCategorieInput, Prisma.ProduitUncheckedCreateWithoutCategorieInput> | Prisma.ProduitCreateWithoutCategorieInput[] | Prisma.ProduitUncheckedCreateWithoutCategorieInput[];
    connectOrCreate?: Prisma.ProduitCreateOrConnectWithoutCategorieInput | Prisma.ProduitCreateOrConnectWithoutCategorieInput[];
    createMany?: Prisma.ProduitCreateManyCategorieInputEnvelope;
    connect?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
};
export type ProduitUncheckedCreateNestedManyWithoutCategorieInput = {
    create?: Prisma.XOR<Prisma.ProduitCreateWithoutCategorieInput, Prisma.ProduitUncheckedCreateWithoutCategorieInput> | Prisma.ProduitCreateWithoutCategorieInput[] | Prisma.ProduitUncheckedCreateWithoutCategorieInput[];
    connectOrCreate?: Prisma.ProduitCreateOrConnectWithoutCategorieInput | Prisma.ProduitCreateOrConnectWithoutCategorieInput[];
    createMany?: Prisma.ProduitCreateManyCategorieInputEnvelope;
    connect?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
};
export type ProduitUpdateManyWithoutCategorieNestedInput = {
    create?: Prisma.XOR<Prisma.ProduitCreateWithoutCategorieInput, Prisma.ProduitUncheckedCreateWithoutCategorieInput> | Prisma.ProduitCreateWithoutCategorieInput[] | Prisma.ProduitUncheckedCreateWithoutCategorieInput[];
    connectOrCreate?: Prisma.ProduitCreateOrConnectWithoutCategorieInput | Prisma.ProduitCreateOrConnectWithoutCategorieInput[];
    upsert?: Prisma.ProduitUpsertWithWhereUniqueWithoutCategorieInput | Prisma.ProduitUpsertWithWhereUniqueWithoutCategorieInput[];
    createMany?: Prisma.ProduitCreateManyCategorieInputEnvelope;
    set?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
    disconnect?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
    delete?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
    connect?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
    update?: Prisma.ProduitUpdateWithWhereUniqueWithoutCategorieInput | Prisma.ProduitUpdateWithWhereUniqueWithoutCategorieInput[];
    updateMany?: Prisma.ProduitUpdateManyWithWhereWithoutCategorieInput | Prisma.ProduitUpdateManyWithWhereWithoutCategorieInput[];
    deleteMany?: Prisma.ProduitScalarWhereInput | Prisma.ProduitScalarWhereInput[];
};
export type ProduitUncheckedUpdateManyWithoutCategorieNestedInput = {
    create?: Prisma.XOR<Prisma.ProduitCreateWithoutCategorieInput, Prisma.ProduitUncheckedCreateWithoutCategorieInput> | Prisma.ProduitCreateWithoutCategorieInput[] | Prisma.ProduitUncheckedCreateWithoutCategorieInput[];
    connectOrCreate?: Prisma.ProduitCreateOrConnectWithoutCategorieInput | Prisma.ProduitCreateOrConnectWithoutCategorieInput[];
    upsert?: Prisma.ProduitUpsertWithWhereUniqueWithoutCategorieInput | Prisma.ProduitUpsertWithWhereUniqueWithoutCategorieInput[];
    createMany?: Prisma.ProduitCreateManyCategorieInputEnvelope;
    set?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
    disconnect?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
    delete?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
    connect?: Prisma.ProduitWhereUniqueInput | Prisma.ProduitWhereUniqueInput[];
    update?: Prisma.ProduitUpdateWithWhereUniqueWithoutCategorieInput | Prisma.ProduitUpdateWithWhereUniqueWithoutCategorieInput[];
    updateMany?: Prisma.ProduitUpdateManyWithWhereWithoutCategorieInput | Prisma.ProduitUpdateManyWithWhereWithoutCategorieInput[];
    deleteMany?: Prisma.ProduitScalarWhereInput | Prisma.ProduitScalarWhereInput[];
};
export type DecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type ProduitCreateNestedOneWithoutPhotosInput = {
    create?: Prisma.XOR<Prisma.ProduitCreateWithoutPhotosInput, Prisma.ProduitUncheckedCreateWithoutPhotosInput>;
    connectOrCreate?: Prisma.ProduitCreateOrConnectWithoutPhotosInput;
    connect?: Prisma.ProduitWhereUniqueInput;
};
export type ProduitUpdateOneRequiredWithoutPhotosNestedInput = {
    create?: Prisma.XOR<Prisma.ProduitCreateWithoutPhotosInput, Prisma.ProduitUncheckedCreateWithoutPhotosInput>;
    connectOrCreate?: Prisma.ProduitCreateOrConnectWithoutPhotosInput;
    upsert?: Prisma.ProduitUpsertWithoutPhotosInput;
    connect?: Prisma.ProduitWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ProduitUpdateToOneWithWhereWithoutPhotosInput, Prisma.ProduitUpdateWithoutPhotosInput>, Prisma.ProduitUncheckedUpdateWithoutPhotosInput>;
};
export type ProduitCreateNestedOneWithoutConversationsInput = {
    create?: Prisma.XOR<Prisma.ProduitCreateWithoutConversationsInput, Prisma.ProduitUncheckedCreateWithoutConversationsInput>;
    connectOrCreate?: Prisma.ProduitCreateOrConnectWithoutConversationsInput;
    connect?: Prisma.ProduitWhereUniqueInput;
};
export type ProduitUpdateOneWithoutConversationsNestedInput = {
    create?: Prisma.XOR<Prisma.ProduitCreateWithoutConversationsInput, Prisma.ProduitUncheckedCreateWithoutConversationsInput>;
    connectOrCreate?: Prisma.ProduitCreateOrConnectWithoutConversationsInput;
    upsert?: Prisma.ProduitUpsertWithoutConversationsInput;
    disconnect?: Prisma.ProduitWhereInput | boolean;
    delete?: Prisma.ProduitWhereInput | boolean;
    connect?: Prisma.ProduitWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ProduitUpdateToOneWithWhereWithoutConversationsInput, Prisma.ProduitUpdateWithoutConversationsInput>, Prisma.ProduitUncheckedUpdateWithoutConversationsInput>;
};
export type ProduitCreateNestedOneWithoutSignalementsInput = {
    create?: Prisma.XOR<Prisma.ProduitCreateWithoutSignalementsInput, Prisma.ProduitUncheckedCreateWithoutSignalementsInput>;
    connectOrCreate?: Prisma.ProduitCreateOrConnectWithoutSignalementsInput;
    connect?: Prisma.ProduitWhereUniqueInput;
};
export type ProduitUpdateOneWithoutSignalementsNestedInput = {
    create?: Prisma.XOR<Prisma.ProduitCreateWithoutSignalementsInput, Prisma.ProduitUncheckedCreateWithoutSignalementsInput>;
    connectOrCreate?: Prisma.ProduitCreateOrConnectWithoutSignalementsInput;
    upsert?: Prisma.ProduitUpsertWithoutSignalementsInput;
    disconnect?: Prisma.ProduitWhereInput | boolean;
    delete?: Prisma.ProduitWhereInput | boolean;
    connect?: Prisma.ProduitWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ProduitUpdateToOneWithWhereWithoutSignalementsInput, Prisma.ProduitUpdateWithoutSignalementsInput>, Prisma.ProduitUncheckedUpdateWithoutSignalementsInput>;
};
export type ProduitCreateNestedOneWithoutHistoriquesInput = {
    create?: Prisma.XOR<Prisma.ProduitCreateWithoutHistoriquesInput, Prisma.ProduitUncheckedCreateWithoutHistoriquesInput>;
    connectOrCreate?: Prisma.ProduitCreateOrConnectWithoutHistoriquesInput;
    connect?: Prisma.ProduitWhereUniqueInput;
};
export type ProduitUpdateOneWithoutHistoriquesNestedInput = {
    create?: Prisma.XOR<Prisma.ProduitCreateWithoutHistoriquesInput, Prisma.ProduitUncheckedCreateWithoutHistoriquesInput>;
    connectOrCreate?: Prisma.ProduitCreateOrConnectWithoutHistoriquesInput;
    upsert?: Prisma.ProduitUpsertWithoutHistoriquesInput;
    disconnect?: Prisma.ProduitWhereInput | boolean;
    delete?: Prisma.ProduitWhereInput | boolean;
    connect?: Prisma.ProduitWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ProduitUpdateToOneWithWhereWithoutHistoriquesInput, Prisma.ProduitUpdateWithoutHistoriquesInput>, Prisma.ProduitUncheckedUpdateWithoutHistoriquesInput>;
};
export type ProduitCreateNestedOneWithoutRecettesInput = {
    create?: Prisma.XOR<Prisma.ProduitCreateWithoutRecettesInput, Prisma.ProduitUncheckedCreateWithoutRecettesInput>;
    connectOrCreate?: Prisma.ProduitCreateOrConnectWithoutRecettesInput;
    connect?: Prisma.ProduitWhereUniqueInput;
};
export type ProduitUpdateOneWithoutRecettesNestedInput = {
    create?: Prisma.XOR<Prisma.ProduitCreateWithoutRecettesInput, Prisma.ProduitUncheckedCreateWithoutRecettesInput>;
    connectOrCreate?: Prisma.ProduitCreateOrConnectWithoutRecettesInput;
    upsert?: Prisma.ProduitUpsertWithoutRecettesInput;
    disconnect?: Prisma.ProduitWhereInput | boolean;
    delete?: Prisma.ProduitWhereInput | boolean;
    connect?: Prisma.ProduitWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ProduitUpdateToOneWithWhereWithoutRecettesInput, Prisma.ProduitUpdateWithoutRecettesInput>, Prisma.ProduitUncheckedUpdateWithoutRecettesInput>;
};
export type ProduitCreateWithoutVendeurInput = {
    id?: string;
    nom: string;
    description: string;
    prix: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: string;
    localisation?: string | null;
    estDisponible?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    categorie: Prisma.CategorieCreateNestedOneWithoutProduitsInput;
    photos?: Prisma.PhotoProduitCreateNestedManyWithoutProduitInput;
    conversations?: Prisma.ConversationCreateNestedManyWithoutProduitInput;
    historiques?: Prisma.HistoriqueCreateNestedManyWithoutProduitInput;
    recettes?: Prisma.RecetteCreateNestedManyWithoutProduitInput;
    signalements?: Prisma.SignalementCreateNestedManyWithoutProduitInput;
};
export type ProduitUncheckedCreateWithoutVendeurInput = {
    id?: string;
    nom: string;
    description: string;
    prix: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: string;
    localisation?: string | null;
    estDisponible?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    categorieId: string;
    photos?: Prisma.PhotoProduitUncheckedCreateNestedManyWithoutProduitInput;
    conversations?: Prisma.ConversationUncheckedCreateNestedManyWithoutProduitInput;
    historiques?: Prisma.HistoriqueUncheckedCreateNestedManyWithoutProduitInput;
    recettes?: Prisma.RecetteUncheckedCreateNestedManyWithoutProduitInput;
    signalements?: Prisma.SignalementUncheckedCreateNestedManyWithoutProduitInput;
};
export type ProduitCreateOrConnectWithoutVendeurInput = {
    where: Prisma.ProduitWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProduitCreateWithoutVendeurInput, Prisma.ProduitUncheckedCreateWithoutVendeurInput>;
};
export type ProduitCreateManyVendeurInputEnvelope = {
    data: Prisma.ProduitCreateManyVendeurInput | Prisma.ProduitCreateManyVendeurInput[];
    skipDuplicates?: boolean;
};
export type ProduitUpsertWithWhereUniqueWithoutVendeurInput = {
    where: Prisma.ProduitWhereUniqueInput;
    update: Prisma.XOR<Prisma.ProduitUpdateWithoutVendeurInput, Prisma.ProduitUncheckedUpdateWithoutVendeurInput>;
    create: Prisma.XOR<Prisma.ProduitCreateWithoutVendeurInput, Prisma.ProduitUncheckedCreateWithoutVendeurInput>;
};
export type ProduitUpdateWithWhereUniqueWithoutVendeurInput = {
    where: Prisma.ProduitWhereUniqueInput;
    data: Prisma.XOR<Prisma.ProduitUpdateWithoutVendeurInput, Prisma.ProduitUncheckedUpdateWithoutVendeurInput>;
};
export type ProduitUpdateManyWithWhereWithoutVendeurInput = {
    where: Prisma.ProduitScalarWhereInput;
    data: Prisma.XOR<Prisma.ProduitUpdateManyMutationInput, Prisma.ProduitUncheckedUpdateManyWithoutVendeurInput>;
};
export type ProduitScalarWhereInput = {
    AND?: Prisma.ProduitScalarWhereInput | Prisma.ProduitScalarWhereInput[];
    OR?: Prisma.ProduitScalarWhereInput[];
    NOT?: Prisma.ProduitScalarWhereInput | Prisma.ProduitScalarWhereInput[];
    id?: Prisma.StringFilter<"Produit"> | string;
    nom?: Prisma.StringFilter<"Produit"> | string;
    description?: Prisma.StringFilter<"Produit"> | string;
    prix?: Prisma.DecimalFilter<"Produit"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFilter<"Produit"> | string;
    localisation?: Prisma.StringNullableFilter<"Produit"> | string | null;
    estDisponible?: Prisma.BoolFilter<"Produit"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Produit"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Produit"> | Date | string;
    vendeurId?: Prisma.StringFilter<"Produit"> | string;
    categorieId?: Prisma.StringFilter<"Produit"> | string;
};
export type ProduitCreateWithoutCategorieInput = {
    id?: string;
    nom: string;
    description: string;
    prix: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: string;
    localisation?: string | null;
    estDisponible?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vendeur: Prisma.UtilisateurCreateNestedOneWithoutProduitsInput;
    photos?: Prisma.PhotoProduitCreateNestedManyWithoutProduitInput;
    conversations?: Prisma.ConversationCreateNestedManyWithoutProduitInput;
    historiques?: Prisma.HistoriqueCreateNestedManyWithoutProduitInput;
    recettes?: Prisma.RecetteCreateNestedManyWithoutProduitInput;
    signalements?: Prisma.SignalementCreateNestedManyWithoutProduitInput;
};
export type ProduitUncheckedCreateWithoutCategorieInput = {
    id?: string;
    nom: string;
    description: string;
    prix: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: string;
    localisation?: string | null;
    estDisponible?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vendeurId: string;
    photos?: Prisma.PhotoProduitUncheckedCreateNestedManyWithoutProduitInput;
    conversations?: Prisma.ConversationUncheckedCreateNestedManyWithoutProduitInput;
    historiques?: Prisma.HistoriqueUncheckedCreateNestedManyWithoutProduitInput;
    recettes?: Prisma.RecetteUncheckedCreateNestedManyWithoutProduitInput;
    signalements?: Prisma.SignalementUncheckedCreateNestedManyWithoutProduitInput;
};
export type ProduitCreateOrConnectWithoutCategorieInput = {
    where: Prisma.ProduitWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProduitCreateWithoutCategorieInput, Prisma.ProduitUncheckedCreateWithoutCategorieInput>;
};
export type ProduitCreateManyCategorieInputEnvelope = {
    data: Prisma.ProduitCreateManyCategorieInput | Prisma.ProduitCreateManyCategorieInput[];
    skipDuplicates?: boolean;
};
export type ProduitUpsertWithWhereUniqueWithoutCategorieInput = {
    where: Prisma.ProduitWhereUniqueInput;
    update: Prisma.XOR<Prisma.ProduitUpdateWithoutCategorieInput, Prisma.ProduitUncheckedUpdateWithoutCategorieInput>;
    create: Prisma.XOR<Prisma.ProduitCreateWithoutCategorieInput, Prisma.ProduitUncheckedCreateWithoutCategorieInput>;
};
export type ProduitUpdateWithWhereUniqueWithoutCategorieInput = {
    where: Prisma.ProduitWhereUniqueInput;
    data: Prisma.XOR<Prisma.ProduitUpdateWithoutCategorieInput, Prisma.ProduitUncheckedUpdateWithoutCategorieInput>;
};
export type ProduitUpdateManyWithWhereWithoutCategorieInput = {
    where: Prisma.ProduitScalarWhereInput;
    data: Prisma.XOR<Prisma.ProduitUpdateManyMutationInput, Prisma.ProduitUncheckedUpdateManyWithoutCategorieInput>;
};
export type ProduitCreateWithoutPhotosInput = {
    id?: string;
    nom: string;
    description: string;
    prix: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: string;
    localisation?: string | null;
    estDisponible?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vendeur: Prisma.UtilisateurCreateNestedOneWithoutProduitsInput;
    categorie: Prisma.CategorieCreateNestedOneWithoutProduitsInput;
    conversations?: Prisma.ConversationCreateNestedManyWithoutProduitInput;
    historiques?: Prisma.HistoriqueCreateNestedManyWithoutProduitInput;
    recettes?: Prisma.RecetteCreateNestedManyWithoutProduitInput;
    signalements?: Prisma.SignalementCreateNestedManyWithoutProduitInput;
};
export type ProduitUncheckedCreateWithoutPhotosInput = {
    id?: string;
    nom: string;
    description: string;
    prix: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: string;
    localisation?: string | null;
    estDisponible?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vendeurId: string;
    categorieId: string;
    conversations?: Prisma.ConversationUncheckedCreateNestedManyWithoutProduitInput;
    historiques?: Prisma.HistoriqueUncheckedCreateNestedManyWithoutProduitInput;
    recettes?: Prisma.RecetteUncheckedCreateNestedManyWithoutProduitInput;
    signalements?: Prisma.SignalementUncheckedCreateNestedManyWithoutProduitInput;
};
export type ProduitCreateOrConnectWithoutPhotosInput = {
    where: Prisma.ProduitWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProduitCreateWithoutPhotosInput, Prisma.ProduitUncheckedCreateWithoutPhotosInput>;
};
export type ProduitUpsertWithoutPhotosInput = {
    update: Prisma.XOR<Prisma.ProduitUpdateWithoutPhotosInput, Prisma.ProduitUncheckedUpdateWithoutPhotosInput>;
    create: Prisma.XOR<Prisma.ProduitCreateWithoutPhotosInput, Prisma.ProduitUncheckedCreateWithoutPhotosInput>;
    where?: Prisma.ProduitWhereInput;
};
export type ProduitUpdateToOneWithWhereWithoutPhotosInput = {
    where?: Prisma.ProduitWhereInput;
    data: Prisma.XOR<Prisma.ProduitUpdateWithoutPhotosInput, Prisma.ProduitUncheckedUpdateWithoutPhotosInput>;
};
export type ProduitUpdateWithoutPhotosInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vendeur?: Prisma.UtilisateurUpdateOneRequiredWithoutProduitsNestedInput;
    categorie?: Prisma.CategorieUpdateOneRequiredWithoutProduitsNestedInput;
    conversations?: Prisma.ConversationUpdateManyWithoutProduitNestedInput;
    historiques?: Prisma.HistoriqueUpdateManyWithoutProduitNestedInput;
    recettes?: Prisma.RecetteUpdateManyWithoutProduitNestedInput;
    signalements?: Prisma.SignalementUpdateManyWithoutProduitNestedInput;
};
export type ProduitUncheckedUpdateWithoutPhotosInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vendeurId?: Prisma.StringFieldUpdateOperationsInput | string;
    categorieId?: Prisma.StringFieldUpdateOperationsInput | string;
    conversations?: Prisma.ConversationUncheckedUpdateManyWithoutProduitNestedInput;
    historiques?: Prisma.HistoriqueUncheckedUpdateManyWithoutProduitNestedInput;
    recettes?: Prisma.RecetteUncheckedUpdateManyWithoutProduitNestedInput;
    signalements?: Prisma.SignalementUncheckedUpdateManyWithoutProduitNestedInput;
};
export type ProduitCreateWithoutConversationsInput = {
    id?: string;
    nom: string;
    description: string;
    prix: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: string;
    localisation?: string | null;
    estDisponible?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vendeur: Prisma.UtilisateurCreateNestedOneWithoutProduitsInput;
    categorie: Prisma.CategorieCreateNestedOneWithoutProduitsInput;
    photos?: Prisma.PhotoProduitCreateNestedManyWithoutProduitInput;
    historiques?: Prisma.HistoriqueCreateNestedManyWithoutProduitInput;
    recettes?: Prisma.RecetteCreateNestedManyWithoutProduitInput;
    signalements?: Prisma.SignalementCreateNestedManyWithoutProduitInput;
};
export type ProduitUncheckedCreateWithoutConversationsInput = {
    id?: string;
    nom: string;
    description: string;
    prix: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: string;
    localisation?: string | null;
    estDisponible?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vendeurId: string;
    categorieId: string;
    photos?: Prisma.PhotoProduitUncheckedCreateNestedManyWithoutProduitInput;
    historiques?: Prisma.HistoriqueUncheckedCreateNestedManyWithoutProduitInput;
    recettes?: Prisma.RecetteUncheckedCreateNestedManyWithoutProduitInput;
    signalements?: Prisma.SignalementUncheckedCreateNestedManyWithoutProduitInput;
};
export type ProduitCreateOrConnectWithoutConversationsInput = {
    where: Prisma.ProduitWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProduitCreateWithoutConversationsInput, Prisma.ProduitUncheckedCreateWithoutConversationsInput>;
};
export type ProduitUpsertWithoutConversationsInput = {
    update: Prisma.XOR<Prisma.ProduitUpdateWithoutConversationsInput, Prisma.ProduitUncheckedUpdateWithoutConversationsInput>;
    create: Prisma.XOR<Prisma.ProduitCreateWithoutConversationsInput, Prisma.ProduitUncheckedCreateWithoutConversationsInput>;
    where?: Prisma.ProduitWhereInput;
};
export type ProduitUpdateToOneWithWhereWithoutConversationsInput = {
    where?: Prisma.ProduitWhereInput;
    data: Prisma.XOR<Prisma.ProduitUpdateWithoutConversationsInput, Prisma.ProduitUncheckedUpdateWithoutConversationsInput>;
};
export type ProduitUpdateWithoutConversationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vendeur?: Prisma.UtilisateurUpdateOneRequiredWithoutProduitsNestedInput;
    categorie?: Prisma.CategorieUpdateOneRequiredWithoutProduitsNestedInput;
    photos?: Prisma.PhotoProduitUpdateManyWithoutProduitNestedInput;
    historiques?: Prisma.HistoriqueUpdateManyWithoutProduitNestedInput;
    recettes?: Prisma.RecetteUpdateManyWithoutProduitNestedInput;
    signalements?: Prisma.SignalementUpdateManyWithoutProduitNestedInput;
};
export type ProduitUncheckedUpdateWithoutConversationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vendeurId?: Prisma.StringFieldUpdateOperationsInput | string;
    categorieId?: Prisma.StringFieldUpdateOperationsInput | string;
    photos?: Prisma.PhotoProduitUncheckedUpdateManyWithoutProduitNestedInput;
    historiques?: Prisma.HistoriqueUncheckedUpdateManyWithoutProduitNestedInput;
    recettes?: Prisma.RecetteUncheckedUpdateManyWithoutProduitNestedInput;
    signalements?: Prisma.SignalementUncheckedUpdateManyWithoutProduitNestedInput;
};
export type ProduitCreateWithoutSignalementsInput = {
    id?: string;
    nom: string;
    description: string;
    prix: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: string;
    localisation?: string | null;
    estDisponible?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vendeur: Prisma.UtilisateurCreateNestedOneWithoutProduitsInput;
    categorie: Prisma.CategorieCreateNestedOneWithoutProduitsInput;
    photos?: Prisma.PhotoProduitCreateNestedManyWithoutProduitInput;
    conversations?: Prisma.ConversationCreateNestedManyWithoutProduitInput;
    historiques?: Prisma.HistoriqueCreateNestedManyWithoutProduitInput;
    recettes?: Prisma.RecetteCreateNestedManyWithoutProduitInput;
};
export type ProduitUncheckedCreateWithoutSignalementsInput = {
    id?: string;
    nom: string;
    description: string;
    prix: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: string;
    localisation?: string | null;
    estDisponible?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vendeurId: string;
    categorieId: string;
    photos?: Prisma.PhotoProduitUncheckedCreateNestedManyWithoutProduitInput;
    conversations?: Prisma.ConversationUncheckedCreateNestedManyWithoutProduitInput;
    historiques?: Prisma.HistoriqueUncheckedCreateNestedManyWithoutProduitInput;
    recettes?: Prisma.RecetteUncheckedCreateNestedManyWithoutProduitInput;
};
export type ProduitCreateOrConnectWithoutSignalementsInput = {
    where: Prisma.ProduitWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProduitCreateWithoutSignalementsInput, Prisma.ProduitUncheckedCreateWithoutSignalementsInput>;
};
export type ProduitUpsertWithoutSignalementsInput = {
    update: Prisma.XOR<Prisma.ProduitUpdateWithoutSignalementsInput, Prisma.ProduitUncheckedUpdateWithoutSignalementsInput>;
    create: Prisma.XOR<Prisma.ProduitCreateWithoutSignalementsInput, Prisma.ProduitUncheckedCreateWithoutSignalementsInput>;
    where?: Prisma.ProduitWhereInput;
};
export type ProduitUpdateToOneWithWhereWithoutSignalementsInput = {
    where?: Prisma.ProduitWhereInput;
    data: Prisma.XOR<Prisma.ProduitUpdateWithoutSignalementsInput, Prisma.ProduitUncheckedUpdateWithoutSignalementsInput>;
};
export type ProduitUpdateWithoutSignalementsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vendeur?: Prisma.UtilisateurUpdateOneRequiredWithoutProduitsNestedInput;
    categorie?: Prisma.CategorieUpdateOneRequiredWithoutProduitsNestedInput;
    photos?: Prisma.PhotoProduitUpdateManyWithoutProduitNestedInput;
    conversations?: Prisma.ConversationUpdateManyWithoutProduitNestedInput;
    historiques?: Prisma.HistoriqueUpdateManyWithoutProduitNestedInput;
    recettes?: Prisma.RecetteUpdateManyWithoutProduitNestedInput;
};
export type ProduitUncheckedUpdateWithoutSignalementsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vendeurId?: Prisma.StringFieldUpdateOperationsInput | string;
    categorieId?: Prisma.StringFieldUpdateOperationsInput | string;
    photos?: Prisma.PhotoProduitUncheckedUpdateManyWithoutProduitNestedInput;
    conversations?: Prisma.ConversationUncheckedUpdateManyWithoutProduitNestedInput;
    historiques?: Prisma.HistoriqueUncheckedUpdateManyWithoutProduitNestedInput;
    recettes?: Prisma.RecetteUncheckedUpdateManyWithoutProduitNestedInput;
};
export type ProduitCreateWithoutHistoriquesInput = {
    id?: string;
    nom: string;
    description: string;
    prix: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: string;
    localisation?: string | null;
    estDisponible?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vendeur: Prisma.UtilisateurCreateNestedOneWithoutProduitsInput;
    categorie: Prisma.CategorieCreateNestedOneWithoutProduitsInput;
    photos?: Prisma.PhotoProduitCreateNestedManyWithoutProduitInput;
    conversations?: Prisma.ConversationCreateNestedManyWithoutProduitInput;
    recettes?: Prisma.RecetteCreateNestedManyWithoutProduitInput;
    signalements?: Prisma.SignalementCreateNestedManyWithoutProduitInput;
};
export type ProduitUncheckedCreateWithoutHistoriquesInput = {
    id?: string;
    nom: string;
    description: string;
    prix: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: string;
    localisation?: string | null;
    estDisponible?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vendeurId: string;
    categorieId: string;
    photos?: Prisma.PhotoProduitUncheckedCreateNestedManyWithoutProduitInput;
    conversations?: Prisma.ConversationUncheckedCreateNestedManyWithoutProduitInput;
    recettes?: Prisma.RecetteUncheckedCreateNestedManyWithoutProduitInput;
    signalements?: Prisma.SignalementUncheckedCreateNestedManyWithoutProduitInput;
};
export type ProduitCreateOrConnectWithoutHistoriquesInput = {
    where: Prisma.ProduitWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProduitCreateWithoutHistoriquesInput, Prisma.ProduitUncheckedCreateWithoutHistoriquesInput>;
};
export type ProduitUpsertWithoutHistoriquesInput = {
    update: Prisma.XOR<Prisma.ProduitUpdateWithoutHistoriquesInput, Prisma.ProduitUncheckedUpdateWithoutHistoriquesInput>;
    create: Prisma.XOR<Prisma.ProduitCreateWithoutHistoriquesInput, Prisma.ProduitUncheckedCreateWithoutHistoriquesInput>;
    where?: Prisma.ProduitWhereInput;
};
export type ProduitUpdateToOneWithWhereWithoutHistoriquesInput = {
    where?: Prisma.ProduitWhereInput;
    data: Prisma.XOR<Prisma.ProduitUpdateWithoutHistoriquesInput, Prisma.ProduitUncheckedUpdateWithoutHistoriquesInput>;
};
export type ProduitUpdateWithoutHistoriquesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vendeur?: Prisma.UtilisateurUpdateOneRequiredWithoutProduitsNestedInput;
    categorie?: Prisma.CategorieUpdateOneRequiredWithoutProduitsNestedInput;
    photos?: Prisma.PhotoProduitUpdateManyWithoutProduitNestedInput;
    conversations?: Prisma.ConversationUpdateManyWithoutProduitNestedInput;
    recettes?: Prisma.RecetteUpdateManyWithoutProduitNestedInput;
    signalements?: Prisma.SignalementUpdateManyWithoutProduitNestedInput;
};
export type ProduitUncheckedUpdateWithoutHistoriquesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vendeurId?: Prisma.StringFieldUpdateOperationsInput | string;
    categorieId?: Prisma.StringFieldUpdateOperationsInput | string;
    photos?: Prisma.PhotoProduitUncheckedUpdateManyWithoutProduitNestedInput;
    conversations?: Prisma.ConversationUncheckedUpdateManyWithoutProduitNestedInput;
    recettes?: Prisma.RecetteUncheckedUpdateManyWithoutProduitNestedInput;
    signalements?: Prisma.SignalementUncheckedUpdateManyWithoutProduitNestedInput;
};
export type ProduitCreateWithoutRecettesInput = {
    id?: string;
    nom: string;
    description: string;
    prix: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: string;
    localisation?: string | null;
    estDisponible?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vendeur: Prisma.UtilisateurCreateNestedOneWithoutProduitsInput;
    categorie: Prisma.CategorieCreateNestedOneWithoutProduitsInput;
    photos?: Prisma.PhotoProduitCreateNestedManyWithoutProduitInput;
    conversations?: Prisma.ConversationCreateNestedManyWithoutProduitInput;
    historiques?: Prisma.HistoriqueCreateNestedManyWithoutProduitInput;
    signalements?: Prisma.SignalementCreateNestedManyWithoutProduitInput;
};
export type ProduitUncheckedCreateWithoutRecettesInput = {
    id?: string;
    nom: string;
    description: string;
    prix: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: string;
    localisation?: string | null;
    estDisponible?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vendeurId: string;
    categorieId: string;
    photos?: Prisma.PhotoProduitUncheckedCreateNestedManyWithoutProduitInput;
    conversations?: Prisma.ConversationUncheckedCreateNestedManyWithoutProduitInput;
    historiques?: Prisma.HistoriqueUncheckedCreateNestedManyWithoutProduitInput;
    signalements?: Prisma.SignalementUncheckedCreateNestedManyWithoutProduitInput;
};
export type ProduitCreateOrConnectWithoutRecettesInput = {
    where: Prisma.ProduitWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProduitCreateWithoutRecettesInput, Prisma.ProduitUncheckedCreateWithoutRecettesInput>;
};
export type ProduitUpsertWithoutRecettesInput = {
    update: Prisma.XOR<Prisma.ProduitUpdateWithoutRecettesInput, Prisma.ProduitUncheckedUpdateWithoutRecettesInput>;
    create: Prisma.XOR<Prisma.ProduitCreateWithoutRecettesInput, Prisma.ProduitUncheckedCreateWithoutRecettesInput>;
    where?: Prisma.ProduitWhereInput;
};
export type ProduitUpdateToOneWithWhereWithoutRecettesInput = {
    where?: Prisma.ProduitWhereInput;
    data: Prisma.XOR<Prisma.ProduitUpdateWithoutRecettesInput, Prisma.ProduitUncheckedUpdateWithoutRecettesInput>;
};
export type ProduitUpdateWithoutRecettesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vendeur?: Prisma.UtilisateurUpdateOneRequiredWithoutProduitsNestedInput;
    categorie?: Prisma.CategorieUpdateOneRequiredWithoutProduitsNestedInput;
    photos?: Prisma.PhotoProduitUpdateManyWithoutProduitNestedInput;
    conversations?: Prisma.ConversationUpdateManyWithoutProduitNestedInput;
    historiques?: Prisma.HistoriqueUpdateManyWithoutProduitNestedInput;
    signalements?: Prisma.SignalementUpdateManyWithoutProduitNestedInput;
};
export type ProduitUncheckedUpdateWithoutRecettesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vendeurId?: Prisma.StringFieldUpdateOperationsInput | string;
    categorieId?: Prisma.StringFieldUpdateOperationsInput | string;
    photos?: Prisma.PhotoProduitUncheckedUpdateManyWithoutProduitNestedInput;
    conversations?: Prisma.ConversationUncheckedUpdateManyWithoutProduitNestedInput;
    historiques?: Prisma.HistoriqueUncheckedUpdateManyWithoutProduitNestedInput;
    signalements?: Prisma.SignalementUncheckedUpdateManyWithoutProduitNestedInput;
};
export type ProduitCreateManyVendeurInput = {
    id?: string;
    nom: string;
    description: string;
    prix: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: string;
    localisation?: string | null;
    estDisponible?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    categorieId: string;
};
export type ProduitUpdateWithoutVendeurInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    categorie?: Prisma.CategorieUpdateOneRequiredWithoutProduitsNestedInput;
    photos?: Prisma.PhotoProduitUpdateManyWithoutProduitNestedInput;
    conversations?: Prisma.ConversationUpdateManyWithoutProduitNestedInput;
    historiques?: Prisma.HistoriqueUpdateManyWithoutProduitNestedInput;
    recettes?: Prisma.RecetteUpdateManyWithoutProduitNestedInput;
    signalements?: Prisma.SignalementUpdateManyWithoutProduitNestedInput;
};
export type ProduitUncheckedUpdateWithoutVendeurInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    categorieId?: Prisma.StringFieldUpdateOperationsInput | string;
    photos?: Prisma.PhotoProduitUncheckedUpdateManyWithoutProduitNestedInput;
    conversations?: Prisma.ConversationUncheckedUpdateManyWithoutProduitNestedInput;
    historiques?: Prisma.HistoriqueUncheckedUpdateManyWithoutProduitNestedInput;
    recettes?: Prisma.RecetteUncheckedUpdateManyWithoutProduitNestedInput;
    signalements?: Prisma.SignalementUncheckedUpdateManyWithoutProduitNestedInput;
};
export type ProduitUncheckedUpdateManyWithoutVendeurInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    categorieId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type ProduitCreateManyCategorieInput = {
    id?: string;
    nom: string;
    description: string;
    prix: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: string;
    localisation?: string | null;
    estDisponible?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    vendeurId: string;
};
export type ProduitUpdateWithoutCategorieInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vendeur?: Prisma.UtilisateurUpdateOneRequiredWithoutProduitsNestedInput;
    photos?: Prisma.PhotoProduitUpdateManyWithoutProduitNestedInput;
    conversations?: Prisma.ConversationUpdateManyWithoutProduitNestedInput;
    historiques?: Prisma.HistoriqueUpdateManyWithoutProduitNestedInput;
    recettes?: Prisma.RecetteUpdateManyWithoutProduitNestedInput;
    signalements?: Prisma.SignalementUpdateManyWithoutProduitNestedInput;
};
export type ProduitUncheckedUpdateWithoutCategorieInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vendeurId?: Prisma.StringFieldUpdateOperationsInput | string;
    photos?: Prisma.PhotoProduitUncheckedUpdateManyWithoutProduitNestedInput;
    conversations?: Prisma.ConversationUncheckedUpdateManyWithoutProduitNestedInput;
    historiques?: Prisma.HistoriqueUncheckedUpdateManyWithoutProduitNestedInput;
    recettes?: Prisma.RecetteUncheckedUpdateManyWithoutProduitNestedInput;
    signalements?: Prisma.SignalementUncheckedUpdateManyWithoutProduitNestedInput;
};
export type ProduitUncheckedUpdateManyWithoutCategorieInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nom?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    prix?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unite?: Prisma.StringFieldUpdateOperationsInput | string;
    localisation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    estDisponible?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    vendeurId?: Prisma.StringFieldUpdateOperationsInput | string;
};
/**
 * Count Type ProduitCountOutputType
 */
export type ProduitCountOutputType = {
    photos: number;
    conversations: number;
    historiques: number;
    recettes: number;
    signalements: number;
};
export type ProduitCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    photos?: boolean | ProduitCountOutputTypeCountPhotosArgs;
    conversations?: boolean | ProduitCountOutputTypeCountConversationsArgs;
    historiques?: boolean | ProduitCountOutputTypeCountHistoriquesArgs;
    recettes?: boolean | ProduitCountOutputTypeCountRecettesArgs;
    signalements?: boolean | ProduitCountOutputTypeCountSignalementsArgs;
};
/**
 * ProduitCountOutputType without action
 */
export type ProduitCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ProduitCountOutputType
     */
    select?: Prisma.ProduitCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * ProduitCountOutputType without action
 */
export type ProduitCountOutputTypeCountPhotosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PhotoProduitWhereInput;
};
/**
 * ProduitCountOutputType without action
 */
export type ProduitCountOutputTypeCountConversationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ConversationWhereInput;
};
/**
 * ProduitCountOutputType without action
 */
export type ProduitCountOutputTypeCountHistoriquesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.HistoriqueWhereInput;
};
/**
 * ProduitCountOutputType without action
 */
export type ProduitCountOutputTypeCountRecettesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RecetteWhereInput;
};
/**
 * ProduitCountOutputType without action
 */
export type ProduitCountOutputTypeCountSignalementsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SignalementWhereInput;
};
export type ProduitSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nom?: boolean;
    description?: boolean;
    prix?: boolean;
    unite?: boolean;
    localisation?: boolean;
    estDisponible?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vendeurId?: boolean;
    categorieId?: boolean;
    vendeur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    categorie?: boolean | Prisma.CategorieDefaultArgs<ExtArgs>;
    photos?: boolean | Prisma.Produit$photosArgs<ExtArgs>;
    conversations?: boolean | Prisma.Produit$conversationsArgs<ExtArgs>;
    historiques?: boolean | Prisma.Produit$historiquesArgs<ExtArgs>;
    recettes?: boolean | Prisma.Produit$recettesArgs<ExtArgs>;
    signalements?: boolean | Prisma.Produit$signalementsArgs<ExtArgs>;
    _count?: boolean | Prisma.ProduitCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["produit"]>;
export type ProduitSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nom?: boolean;
    description?: boolean;
    prix?: boolean;
    unite?: boolean;
    localisation?: boolean;
    estDisponible?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vendeurId?: boolean;
    categorieId?: boolean;
    vendeur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    categorie?: boolean | Prisma.CategorieDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["produit"]>;
export type ProduitSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nom?: boolean;
    description?: boolean;
    prix?: boolean;
    unite?: boolean;
    localisation?: boolean;
    estDisponible?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vendeurId?: boolean;
    categorieId?: boolean;
    vendeur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    categorie?: boolean | Prisma.CategorieDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["produit"]>;
export type ProduitSelectScalar = {
    id?: boolean;
    nom?: boolean;
    description?: boolean;
    prix?: boolean;
    unite?: boolean;
    localisation?: boolean;
    estDisponible?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    vendeurId?: boolean;
    categorieId?: boolean;
};
export type ProduitOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "nom" | "description" | "prix" | "unite" | "localisation" | "estDisponible" | "createdAt" | "updatedAt" | "vendeurId" | "categorieId", ExtArgs["result"]["produit"]>;
export type ProduitInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vendeur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    categorie?: boolean | Prisma.CategorieDefaultArgs<ExtArgs>;
    photos?: boolean | Prisma.Produit$photosArgs<ExtArgs>;
    conversations?: boolean | Prisma.Produit$conversationsArgs<ExtArgs>;
    historiques?: boolean | Prisma.Produit$historiquesArgs<ExtArgs>;
    recettes?: boolean | Prisma.Produit$recettesArgs<ExtArgs>;
    signalements?: boolean | Prisma.Produit$signalementsArgs<ExtArgs>;
    _count?: boolean | Prisma.ProduitCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ProduitIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vendeur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    categorie?: boolean | Prisma.CategorieDefaultArgs<ExtArgs>;
};
export type ProduitIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    vendeur?: boolean | Prisma.UtilisateurDefaultArgs<ExtArgs>;
    categorie?: boolean | Prisma.CategorieDefaultArgs<ExtArgs>;
};
export type $ProduitPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Produit";
    objects: {
        vendeur: Prisma.$UtilisateurPayload<ExtArgs>;
        categorie: Prisma.$CategoriePayload<ExtArgs>;
        photos: Prisma.$PhotoProduitPayload<ExtArgs>[];
        conversations: Prisma.$ConversationPayload<ExtArgs>[];
        historiques: Prisma.$HistoriquePayload<ExtArgs>[];
        recettes: Prisma.$RecettePayload<ExtArgs>[];
        signalements: Prisma.$SignalementPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        nom: string;
        description: string;
        prix: runtime.Decimal;
        unite: string;
        localisation: string | null;
        estDisponible: boolean;
        createdAt: Date;
        updatedAt: Date;
        vendeurId: string;
        categorieId: string;
    }, ExtArgs["result"]["produit"]>;
    composites: {};
};
export type ProduitGetPayload<S extends boolean | null | undefined | ProduitDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ProduitPayload, S>;
export type ProduitCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ProduitFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ProduitCountAggregateInputType | true;
};
export interface ProduitDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Produit'];
        meta: {
            name: 'Produit';
        };
    };
    /**
     * Find zero or one Produit that matches the filter.
     * @param {ProduitFindUniqueArgs} args - Arguments to find a Produit
     * @example
     * // Get one Produit
     * const produit = await prisma.produit.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ProduitFindUniqueArgs>(args: Prisma.SelectSubset<T, ProduitFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ProduitClient<runtime.Types.Result.GetResult<Prisma.$ProduitPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Produit that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ProduitFindUniqueOrThrowArgs} args - Arguments to find a Produit
     * @example
     * // Get one Produit
     * const produit = await prisma.produit.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ProduitFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ProduitFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProduitClient<runtime.Types.Result.GetResult<Prisma.$ProduitPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Produit that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProduitFindFirstArgs} args - Arguments to find a Produit
     * @example
     * // Get one Produit
     * const produit = await prisma.produit.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ProduitFindFirstArgs>(args?: Prisma.SelectSubset<T, ProduitFindFirstArgs<ExtArgs>>): Prisma.Prisma__ProduitClient<runtime.Types.Result.GetResult<Prisma.$ProduitPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Produit that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProduitFindFirstOrThrowArgs} args - Arguments to find a Produit
     * @example
     * // Get one Produit
     * const produit = await prisma.produit.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ProduitFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ProduitFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProduitClient<runtime.Types.Result.GetResult<Prisma.$ProduitPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Produits that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProduitFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Produits
     * const produits = await prisma.produit.findMany()
     *
     * // Get first 10 Produits
     * const produits = await prisma.produit.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const produitWithIdOnly = await prisma.produit.findMany({ select: { id: true } })
     *
     */
    findMany<T extends ProduitFindManyArgs>(args?: Prisma.SelectSubset<T, ProduitFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProduitPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Produit.
     * @param {ProduitCreateArgs} args - Arguments to create a Produit.
     * @example
     * // Create one Produit
     * const Produit = await prisma.produit.create({
     *   data: {
     *     // ... data to create a Produit
     *   }
     * })
     *
     */
    create<T extends ProduitCreateArgs>(args: Prisma.SelectSubset<T, ProduitCreateArgs<ExtArgs>>): Prisma.Prisma__ProduitClient<runtime.Types.Result.GetResult<Prisma.$ProduitPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Produits.
     * @param {ProduitCreateManyArgs} args - Arguments to create many Produits.
     * @example
     * // Create many Produits
     * const produit = await prisma.produit.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends ProduitCreateManyArgs>(args?: Prisma.SelectSubset<T, ProduitCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Produits and returns the data saved in the database.
     * @param {ProduitCreateManyAndReturnArgs} args - Arguments to create many Produits.
     * @example
     * // Create many Produits
     * const produit = await prisma.produit.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Produits and only return the `id`
     * const produitWithIdOnly = await prisma.produit.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends ProduitCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ProduitCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProduitPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Produit.
     * @param {ProduitDeleteArgs} args - Arguments to delete one Produit.
     * @example
     * // Delete one Produit
     * const Produit = await prisma.produit.delete({
     *   where: {
     *     // ... filter to delete one Produit
     *   }
     * })
     *
     */
    delete<T extends ProduitDeleteArgs>(args: Prisma.SelectSubset<T, ProduitDeleteArgs<ExtArgs>>): Prisma.Prisma__ProduitClient<runtime.Types.Result.GetResult<Prisma.$ProduitPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Produit.
     * @param {ProduitUpdateArgs} args - Arguments to update one Produit.
     * @example
     * // Update one Produit
     * const produit = await prisma.produit.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends ProduitUpdateArgs>(args: Prisma.SelectSubset<T, ProduitUpdateArgs<ExtArgs>>): Prisma.Prisma__ProduitClient<runtime.Types.Result.GetResult<Prisma.$ProduitPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Produits.
     * @param {ProduitDeleteManyArgs} args - Arguments to filter Produits to delete.
     * @example
     * // Delete a few Produits
     * const { count } = await prisma.produit.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends ProduitDeleteManyArgs>(args?: Prisma.SelectSubset<T, ProduitDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Produits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProduitUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Produits
     * const produit = await prisma.produit.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends ProduitUpdateManyArgs>(args: Prisma.SelectSubset<T, ProduitUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Produits and returns the data updated in the database.
     * @param {ProduitUpdateManyAndReturnArgs} args - Arguments to update many Produits.
     * @example
     * // Update many Produits
     * const produit = await prisma.produit.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Produits and only return the `id`
     * const produitWithIdOnly = await prisma.produit.updateManyAndReturn({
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
    updateManyAndReturn<T extends ProduitUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ProduitUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProduitPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Produit.
     * @param {ProduitUpsertArgs} args - Arguments to update or create a Produit.
     * @example
     * // Update or create a Produit
     * const produit = await prisma.produit.upsert({
     *   create: {
     *     // ... data to create a Produit
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Produit we want to update
     *   }
     * })
     */
    upsert<T extends ProduitUpsertArgs>(args: Prisma.SelectSubset<T, ProduitUpsertArgs<ExtArgs>>): Prisma.Prisma__ProduitClient<runtime.Types.Result.GetResult<Prisma.$ProduitPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Produits.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProduitCountArgs} args - Arguments to filter Produits to count.
     * @example
     * // Count the number of Produits
     * const count = await prisma.produit.count({
     *   where: {
     *     // ... the filter for the Produits we want to count
     *   }
     * })
    **/
    count<T extends ProduitCountArgs>(args?: Prisma.Subset<T, ProduitCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ProduitCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Produit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProduitAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ProduitAggregateArgs>(args: Prisma.Subset<T, ProduitAggregateArgs>): Prisma.PrismaPromise<GetProduitAggregateType<T>>;
    /**
     * Group by Produit.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ProduitGroupByArgs} args - Group by arguments.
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
    groupBy<T extends ProduitGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ProduitGroupByArgs['orderBy'];
    } : {
        orderBy?: ProduitGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ProduitGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProduitGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Produit model
     */
    readonly fields: ProduitFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Produit.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__ProduitClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    vendeur<T extends Prisma.UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UtilisateurDefaultArgs<ExtArgs>>): Prisma.Prisma__UtilisateurClient<runtime.Types.Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    categorie<T extends Prisma.CategorieDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CategorieDefaultArgs<ExtArgs>>): Prisma.Prisma__CategorieClient<runtime.Types.Result.GetResult<Prisma.$CategoriePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    photos<T extends Prisma.Produit$photosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Produit$photosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PhotoProduitPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    conversations<T extends Prisma.Produit$conversationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Produit$conversationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ConversationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    historiques<T extends Prisma.Produit$historiquesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Produit$historiquesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$HistoriquePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    recettes<T extends Prisma.Produit$recettesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Produit$recettesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RecettePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    signalements<T extends Prisma.Produit$signalementsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Produit$signalementsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the Produit model
 */
export interface ProduitFieldRefs {
    readonly id: Prisma.FieldRef<"Produit", 'String'>;
    readonly nom: Prisma.FieldRef<"Produit", 'String'>;
    readonly description: Prisma.FieldRef<"Produit", 'String'>;
    readonly prix: Prisma.FieldRef<"Produit", 'Decimal'>;
    readonly unite: Prisma.FieldRef<"Produit", 'String'>;
    readonly localisation: Prisma.FieldRef<"Produit", 'String'>;
    readonly estDisponible: Prisma.FieldRef<"Produit", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"Produit", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Produit", 'DateTime'>;
    readonly vendeurId: Prisma.FieldRef<"Produit", 'String'>;
    readonly categorieId: Prisma.FieldRef<"Produit", 'String'>;
}
/**
 * Produit findUnique
 */
export type ProduitFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Produit to fetch.
     */
    where: Prisma.ProduitWhereUniqueInput;
};
/**
 * Produit findUniqueOrThrow
 */
export type ProduitFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Produit to fetch.
     */
    where: Prisma.ProduitWhereUniqueInput;
};
/**
 * Produit findFirst
 */
export type ProduitFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Produit to fetch.
     */
    where?: Prisma.ProduitWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Produits to fetch.
     */
    orderBy?: Prisma.ProduitOrderByWithRelationInput | Prisma.ProduitOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Produits.
     */
    cursor?: Prisma.ProduitWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Produits from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Produits.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Produits.
     */
    distinct?: Prisma.ProduitScalarFieldEnum | Prisma.ProduitScalarFieldEnum[];
};
/**
 * Produit findFirstOrThrow
 */
export type ProduitFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Produit to fetch.
     */
    where?: Prisma.ProduitWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Produits to fetch.
     */
    orderBy?: Prisma.ProduitOrderByWithRelationInput | Prisma.ProduitOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Produits.
     */
    cursor?: Prisma.ProduitWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Produits from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Produits.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Produits.
     */
    distinct?: Prisma.ProduitScalarFieldEnum | Prisma.ProduitScalarFieldEnum[];
};
/**
 * Produit findMany
 */
export type ProduitFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Produits to fetch.
     */
    where?: Prisma.ProduitWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Produits to fetch.
     */
    orderBy?: Prisma.ProduitOrderByWithRelationInput | Prisma.ProduitOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Produits.
     */
    cursor?: Prisma.ProduitWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Produits from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Produits.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Produits.
     */
    distinct?: Prisma.ProduitScalarFieldEnum | Prisma.ProduitScalarFieldEnum[];
};
/**
 * Produit create
 */
export type ProduitCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a Produit.
     */
    data: Prisma.XOR<Prisma.ProduitCreateInput, Prisma.ProduitUncheckedCreateInput>;
};
/**
 * Produit createMany
 */
export type ProduitCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Produits.
     */
    data: Prisma.ProduitCreateManyInput | Prisma.ProduitCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Produit createManyAndReturn
 */
export type ProduitCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Produit
     */
    select?: Prisma.ProduitSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Produit
     */
    omit?: Prisma.ProduitOmit<ExtArgs> | null;
    /**
     * The data used to create many Produits.
     */
    data: Prisma.ProduitCreateManyInput | Prisma.ProduitCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ProduitIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * Produit update
 */
export type ProduitUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a Produit.
     */
    data: Prisma.XOR<Prisma.ProduitUpdateInput, Prisma.ProduitUncheckedUpdateInput>;
    /**
     * Choose, which Produit to update.
     */
    where: Prisma.ProduitWhereUniqueInput;
};
/**
 * Produit updateMany
 */
export type ProduitUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Produits.
     */
    data: Prisma.XOR<Prisma.ProduitUpdateManyMutationInput, Prisma.ProduitUncheckedUpdateManyInput>;
    /**
     * Filter which Produits to update
     */
    where?: Prisma.ProduitWhereInput;
    /**
     * Limit how many Produits to update.
     */
    limit?: number;
};
/**
 * Produit updateManyAndReturn
 */
export type ProduitUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Produit
     */
    select?: Prisma.ProduitSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Produit
     */
    omit?: Prisma.ProduitOmit<ExtArgs> | null;
    /**
     * The data used to update Produits.
     */
    data: Prisma.XOR<Prisma.ProduitUpdateManyMutationInput, Prisma.ProduitUncheckedUpdateManyInput>;
    /**
     * Filter which Produits to update
     */
    where?: Prisma.ProduitWhereInput;
    /**
     * Limit how many Produits to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ProduitIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * Produit upsert
 */
export type ProduitUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the Produit to update in case it exists.
     */
    where: Prisma.ProduitWhereUniqueInput;
    /**
     * In case the Produit found by the `where` argument doesn't exist, create a new Produit with this data.
     */
    create: Prisma.XOR<Prisma.ProduitCreateInput, Prisma.ProduitUncheckedCreateInput>;
    /**
     * In case the Produit was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.ProduitUpdateInput, Prisma.ProduitUncheckedUpdateInput>;
};
/**
 * Produit delete
 */
export type ProduitDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which Produit to delete.
     */
    where: Prisma.ProduitWhereUniqueInput;
};
/**
 * Produit deleteMany
 */
export type ProduitDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Produits to delete
     */
    where?: Prisma.ProduitWhereInput;
    /**
     * Limit how many Produits to delete.
     */
    limit?: number;
};
/**
 * Produit.photos
 */
export type Produit$photosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PhotoProduit
     */
    select?: Prisma.PhotoProduitSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PhotoProduit
     */
    omit?: Prisma.PhotoProduitOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PhotoProduitInclude<ExtArgs> | null;
    where?: Prisma.PhotoProduitWhereInput;
    orderBy?: Prisma.PhotoProduitOrderByWithRelationInput | Prisma.PhotoProduitOrderByWithRelationInput[];
    cursor?: Prisma.PhotoProduitWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PhotoProduitScalarFieldEnum | Prisma.PhotoProduitScalarFieldEnum[];
};
/**
 * Produit.conversations
 */
export type Produit$conversationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Conversation
     */
    select?: Prisma.ConversationSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Conversation
     */
    omit?: Prisma.ConversationOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ConversationInclude<ExtArgs> | null;
    where?: Prisma.ConversationWhereInput;
    orderBy?: Prisma.ConversationOrderByWithRelationInput | Prisma.ConversationOrderByWithRelationInput[];
    cursor?: Prisma.ConversationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ConversationScalarFieldEnum | Prisma.ConversationScalarFieldEnum[];
};
/**
 * Produit.historiques
 */
export type Produit$historiquesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Historique
     */
    select?: Prisma.HistoriqueSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Historique
     */
    omit?: Prisma.HistoriqueOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.HistoriqueInclude<ExtArgs> | null;
    where?: Prisma.HistoriqueWhereInput;
    orderBy?: Prisma.HistoriqueOrderByWithRelationInput | Prisma.HistoriqueOrderByWithRelationInput[];
    cursor?: Prisma.HistoriqueWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.HistoriqueScalarFieldEnum | Prisma.HistoriqueScalarFieldEnum[];
};
/**
 * Produit.recettes
 */
export type Produit$recettesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Recette
     */
    select?: Prisma.RecetteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Recette
     */
    omit?: Prisma.RecetteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RecetteInclude<ExtArgs> | null;
    where?: Prisma.RecetteWhereInput;
    orderBy?: Prisma.RecetteOrderByWithRelationInput | Prisma.RecetteOrderByWithRelationInput[];
    cursor?: Prisma.RecetteWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RecetteScalarFieldEnum | Prisma.RecetteScalarFieldEnum[];
};
/**
 * Produit.signalements
 */
export type Produit$signalementsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.SignalementWhereInput;
    orderBy?: Prisma.SignalementOrderByWithRelationInput | Prisma.SignalementOrderByWithRelationInput[];
    cursor?: Prisma.SignalementWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SignalementScalarFieldEnum | Prisma.SignalementScalarFieldEnum[];
};
/**
 * Produit without action
 */
export type ProduitDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
//# sourceMappingURL=Produit.d.ts.map