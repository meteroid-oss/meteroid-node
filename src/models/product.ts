// this file is @generated
import { extraProperties } from "../json.js";
import {
  decodeBoolean,
  decodeDateTime,
  decodeObject,
  decodePath,
  decodeString,
} from "../decode.js";
import { type ProductFamilyId, ProductFamilyIdSerializer } from "./productFamilyId.js";
import {
  type ProductFeeStructure,
  ProductFeeStructureSerializer,
} from "./productFeeStructure.js";
import {
  type ProductFeeTypeEnum,
  ProductFeeTypeEnumSerializer,
} from "./productFeeTypeEnum.js";
import { type ProductId, ProductIdSerializer } from "./productId.js";

export interface Product {
  archivedAt?: Date | null | undefined;
  catalog: boolean;
  /** The color token of its icon. */
  color?: string | null | undefined;
  createdAt: Date;
  description?: string | null | undefined;
  feeStructure?: ProductFeeStructure | undefined;
  /**
   * How the product's charges bill it, when they all bill it one way; else the structure it
   * was created with (or had before charges owned theirs); absent otherwise.
   */
  feeType?: (ProductFeeTypeEnum | (string & {})) | undefined;
  /** The icon the dashboard draws the product with, a lucide name. */
  icon?: string | null | undefined;
  id: ProductId;
  name: string;
  productFamilyId: ProductFamilyId;
}

/** Converts `Product` values from (`parse`) and to (`serialize`) their JSON form. */
export const ProductSerializer = {
  parse(json: any, path = "$"): Product {
    decodeObject(json, path);
    return {
      ...extraProperties(json, [
        "archived_at",
        "catalog",
        "color",
        "created_at",
        "description",
        "fee_structure",
        "fee_type",
        "icon",
        "id",
        "name",
        "product_family_id",
      ]),
      archivedAt:
        json["archived_at"] != null
          ? decodeDateTime(json["archived_at"], path, "archived_at")
          : json["archived_at"],
      catalog: decodeBoolean(json["catalog"], path, "catalog"),
      color:
        json["color"] != null
          ? decodeString(json["color"], path, "color")
          : json["color"],
      createdAt: decodeDateTime(json["created_at"], path, "created_at"),
      description:
        json["description"] != null
          ? decodeString(json["description"], path, "description")
          : json["description"],
      feeStructure:
        json["fee_structure"] != null
          ? ProductFeeStructureSerializer.parse(
              json["fee_structure"],
              decodePath(path, "fee_structure")
            )
          : undefined,
      feeType:
        json["fee_type"] != null
          ? ProductFeeTypeEnumSerializer.parse(
              json["fee_type"],
              decodePath(path, "fee_type")
            )
          : undefined,
      icon:
        json["icon"] != null ? decodeString(json["icon"], path, "icon") : json["icon"],
      id: ProductIdSerializer.parse(json["id"], decodePath(path, "id")),
      name: decodeString(json["name"], path, "name"),
      productFamilyId: ProductFamilyIdSerializer.parse(
        json["product_family_id"],
        decodePath(path, "product_family_id")
      ),
    };
  },

  serialize(value: Product): any {
    return {
      ...extraProperties(value, [
        "archivedAt",
        "catalog",
        "color",
        "createdAt",
        "description",
        "feeStructure",
        "feeType",
        "icon",
        "id",
        "name",
        "productFamilyId",
      ]),
      archived_at: value.archivedAt,
      catalog: value.catalog,
      color: value.color,
      created_at: value.createdAt,
      description: value.description,
      fee_structure:
        value.feeStructure != null
          ? ProductFeeStructureSerializer.serialize(value.feeStructure)
          : undefined,
      fee_type:
        value.feeType != null
          ? ProductFeeTypeEnumSerializer.serialize(value.feeType)
          : undefined,
      icon: value.icon,
      id: ProductIdSerializer.serialize(value.id),
      name: value.name,
      product_family_id: ProductFamilyIdSerializer.serialize(value.productFamilyId),
    };
  },
};
