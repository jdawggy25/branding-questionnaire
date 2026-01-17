"use client";

import { UseFormReturn } from "react-hook-form";
import { BlogData } from "@/lib/blog/blog-schema";
import { FormField } from "@/components/ui/form-field";
import { Select } from "@/components/ui/select";
import { CheckboxGroup } from "@/components/ui/checkbox-group";

interface SectionProps {
  form: UseFormReturn<BlogData>;
}

export function BlogHomepageSection({ form }: SectionProps) {
  const { register, watch, setValue } = form;

  return (
    <div className="space-y-6">
      <FormField label="Homepage layout style">
        <Select {...register("blogHomepage.homepageLayout")}>
          <option value="">Select...</option>
          <option value="magazine">Magazine - multiple columns, varied sizes</option>
          <option value="minimal">Minimal - clean list of posts</option>
          <option value="featured">Featured hero + recent posts</option>
          <option value="grid">Grid - equal-sized cards</option>
          <option value="timeline">Timeline/Chronological</option>
        </Select>
      </FormField>

      <FormField label="Hero section style">
        <Select {...register("blogHomepage.heroStyle")}>
          <option value="">Select...</option>
          <option value="latest">Latest post featured</option>
          <option value="featured">Hand-picked featured post</option>
          <option value="static">Static hero with tagline</option>
          <option value="slideshow">Slideshow of top posts</option>
          <option value="none">No hero, straight to content</option>
        </Select>
      </FormField>

      <FormField label="How many posts to show on homepage?">
        <Select {...register("blogHomepage.featuredContentCount")}>
          <option value="">Select...</option>
          <option value="5">5 posts</option>
          <option value="10">10 posts</option>
          <option value="15">15 posts</option>
          <option value="20">20+ posts</option>
        </Select>
      </FormField>

      <FormField label="How to display categories?">
        <Select {...register("blogHomepage.categoriesDisplay")}>
          <option value="">Select...</option>
          <option value="menu">In main navigation</option>
          <option value="sidebar">In sidebar</option>
          <option value="tabs">As tabs on homepage</option>
          <option value="footer">In footer only</option>
          <option value="none">Do not display prominently</option>
        </Select>
      </FormField>

      <FormField label="Sidebar elements (if using sidebar)">
        <CheckboxGroup
          options={[
            { value: "about", label: "About/Bio widget" },
            { value: "categories", label: "Categories list" },
            { value: "popular", label: "Popular posts" },
            { value: "recent", label: "Recent posts" },
            { value: "newsletter", label: "Newsletter signup" },
            { value: "social", label: "Social links" },
            { value: "search", label: "Search box" },
            { value: "tags", label: "Tag cloud" },
          ]}
          value={watch("blogHomepage.sidebarElements") || []}
          onChange={(values) => setValue("blogHomepage.sidebarElements", values)}
          columns={2}
        />
      </FormField>

      <FormField label="Pagination style">
        <Select {...register("blogHomepage.paginationStyle")}>
          <option value="">Select...</option>
          <option value="numbered">Numbered pages</option>
          <option value="load_more">Load more button</option>
          <option value="infinite">Infinite scroll</option>
          <option value="prev_next">Previous/Next only</option>
        </Select>
      </FormField>
    </div>
  );
}
