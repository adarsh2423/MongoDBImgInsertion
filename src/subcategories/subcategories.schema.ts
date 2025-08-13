// src/subcategories/subcategories.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type SubcategoryDocument = Subcategory & Document;

@Schema()
export class Subcategory {
  @Prop({ required: true })
  uniqueId: string;

  @Prop({ required: true })
  sub_cat_name: string;

  @Prop({ type: Types.ObjectId, ref: 'Category' })
  mappedParent: Types.ObjectId;

  @Prop({ type: [Types.ObjectId], ref: 'ChildCategory' })
  mappedChildren: Types.ObjectId[];

  @Prop()
  liveUrl: string;

  @Prop()
  sub_cat_img_url?: string;
}

export const SubcategorySchema = SchemaFactory.createForClass(Subcategory);
