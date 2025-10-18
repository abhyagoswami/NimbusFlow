import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import Typography from "@/components/ui/typography";
import { X, Plus } from "lucide-react";

type FormData = {
  name: string;
  email: string;
  dietary: string[];
  disability: string[];
  notes: string;
  additionalGuests: {
    name: string;
    dietary: string[];
    disability: string[];
    tags: string[];
  }[];
};

type InviteDetailsFormProps = {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  onSubmit: () => void;
  isLoading?: boolean;
};

const commonDietary = [
  "Vegetarian",
  "Vegan",
  "Gluten Free",
  "No Dairy",
  "No Nuts",
  "No Seafood",
  "Kosher",
  "Halal",
  "Allergy",
];

const commonDisability = ["Wheelchair", "No Alcohol"];

const commonTags = [
  "VIP",
  "Family",
  "Business",
  "Friend",
  "Colleague",
  "Plus One",
  "Special Guest",
  "Media",
  "Vendor",
  "Staff",
];

export const InviteDetailsForm = ({
  formData,
  setFormData,
  onSubmit,
  isLoading = false,
}: InviteDetailsFormProps) => {
  const addDietary = (dietary: string) => {
    if (dietary && !formData.dietary.includes(dietary)) {
      setFormData((prev) => ({
        ...prev,
        dietary: [...prev.dietary, dietary],
      }));
    }
  };

  const removeDietary = (dietaryToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      dietary: prev.dietary.filter((c) => c !== dietaryToRemove),
    }));
  };

  const addDisability = (disability: string) => {
    if (disability && !formData.disability.includes(disability)) {
      setFormData((prev) => ({
        ...prev,
        disability: [...prev.disability, disability],
      }));
    }
  };

  const removeDisability = (disabilityToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      disability: prev.disability.filter((c) => c !== disabilityToRemove),
    }));
  };

  const addAdditionalGuest = () => {
    setFormData((prev) => ({
      ...prev,
      additionalGuests: [
        ...prev.additionalGuests,
        { name: "", dietary: [], disability: [], tags: [] },
      ],
    }));
  };

  const removeAdditionalGuest = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      additionalGuests: prev.additionalGuests.filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="space-y-4 text-left">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, name: e.target.value }))
            }
            placeholder="Your full name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, email: e.target.value }))
            }
            placeholder="your.email@example.com"
          />
        </div>
      </div>

      <div className="space-y-4">
        {/* Dietary Requirements */}
        <div className="space-y-2">
          <Label>Dietary Requirements</Label>
          <div className="flex flex-wrap gap-2 mb-2">
            {commonDietary.map((dietary) => (
              <div key={dietary} className="flex items-center space-x-2">
                <Checkbox
                  id={dietary}
                  checked={formData.dietary.includes(dietary)}
                  onCheckedChange={(checked: boolean | "indeterminate") => {
                    if (checked) {
                      addDietary(dietary);
                    } else {
                      removeDietary(dietary);
                    }
                  }}
                />
                <Label htmlFor={dietary} className="text-sm">
                  {dietary}
                </Label>
              </div>
            ))}
          </div>
          {formData.dietary.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.dietary.map((dietary, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="flex items-center gap-1 bg-green-50 border-green-200 text-green-800"
                >
                  {dietary}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeDietary(dietary)}
                  />
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Disability Requirements */}
        <div className="space-y-2">
          <Label>Accessibility Needs</Label>
          <div className="flex flex-wrap gap-2 mb-2">
            {commonDisability.map((disability) => (
              <div key={disability} className="flex items-center space-x-2">
                <Checkbox
                  id={disability}
                  checked={formData.disability.includes(disability)}
                  onCheckedChange={(checked: boolean | "indeterminate") => {
                    if (checked) {
                      addDisability(disability);
                    } else {
                      removeDisability(disability);
                    }
                  }}
                />
                <Label htmlFor={disability} className="text-sm">
                  {disability}
                </Label>
              </div>
            ))}
          </div>
          {formData.disability.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {formData.disability.map((disability, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="flex items-center gap-1 bg-blue-50 border-blue-200 text-blue-800"
                >
                  {disability}
                  <X
                    className="h-3 w-3 cursor-pointer"
                    onClick={() => removeDisability(disability)}
                  />
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <Label>Additional Guests</Label>
          <Button
            type="button"
            onClick={addAdditionalGuest}
            size="sm"
            variant="outline"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Guest
          </Button>
        </div>
        {formData.additionalGuests.map((additionalGuest, index) => (
          <div key={index} className="p-4 border rounded-lg space-y-3">
            <div className="flex justify-between items-center">
              <Typography.P className="font-medium">
                Guest {index + 2}
              </Typography.P>
              <Button
                type="button"
                onClick={() => removeAdditionalGuest(index)}
                size="sm"
                variant="ghost"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            <Input
              placeholder="Guest name"
              value={additionalGuest.name}
              onChange={(e) => {
                const newGuests = [...formData.additionalGuests];
                newGuests[index] = {
                  ...newGuests[index],
                  name: e.target.value,
                };
                setFormData((prev) => ({
                  ...prev,
                  additionalGuests: newGuests,
                }));
              }}
            />

            {/* Tags for additional guest */}
            <div className="space-y-2">
              <Label className="text-sm">Tags</Label>
              <div className="flex flex-wrap gap-2 mb-2">
                {commonTags.map((tag) => (
                  <div key={tag} className="flex items-center space-x-2">
                    <Checkbox
                      id={`${tag}-${index}`}
                      checked={additionalGuest.tags.includes(tag)}
                      onCheckedChange={(checked: boolean | "indeterminate") => {
                        const newGuests = [...formData.additionalGuests];
                        if (checked) {
                          newGuests[index] = {
                            ...newGuests[index],
                            tags: [...newGuests[index].tags, tag],
                          };
                        } else {
                          newGuests[index] = {
                            ...newGuests[index],
                            tags: newGuests[index].tags.filter(
                              (t) => t !== tag,
                            ),
                          };
                        }
                        setFormData((prev) => ({
                          ...prev,
                          additionalGuests: newGuests,
                        }));
                      }}
                    />
                    <Label htmlFor={`${tag}-${index}`} className="text-sm">
                      {tag}
                    </Label>
                  </div>
                ))}
              </div>

              {additionalGuest.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {additionalGuest.tags.map((tag, tagIndex) => (
                    <Badge
                      key={tagIndex}
                      variant="secondary"
                      className="flex items-center gap-1"
                    >
                      {tag}
                      <X
                        className="h-3 w-3 cursor-pointer"
                        onClick={() => {
                          const newGuests = [...formData.additionalGuests];
                          newGuests[index] = {
                            ...newGuests[index],
                            tags: newGuests[index].tags.filter(
                              (t) => t !== tag,
                            ),
                          };
                          setFormData((prev) => ({
                            ...prev,
                            additionalGuests: newGuests,
                          }));
                        }}
                      />
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* Requirements for additional guest */}
            <div className="space-y-4">
              {/* Dietary Requirements */}
              <div className="space-y-2">
                <Label className="text-sm">Dietary Requirements</Label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {commonDietary.map((dietary) => (
                    <div key={dietary} className="flex items-center space-x-2">
                      <Checkbox
                        id={`${dietary}-${index}`}
                        checked={additionalGuest.dietary.includes(dietary)}
                        onCheckedChange={(
                          checked: boolean | "indeterminate",
                        ) => {
                          const newGuests = [...formData.additionalGuests];
                          if (checked) {
                            newGuests[index] = {
                              ...newGuests[index],
                              dietary: [...newGuests[index].dietary, dietary],
                            };
                          } else {
                            newGuests[index] = {
                              ...newGuests[index],
                              dietary: newGuests[index].dietary.filter(
                                (c) => c !== dietary,
                              ),
                            };
                          }
                          setFormData((prev) => ({
                            ...prev,
                            additionalGuests: newGuests,
                          }));
                        }}
                      />
                      <Label
                        htmlFor={`${dietary}-${index}`}
                        className="text-sm"
                      >
                        {dietary}
                      </Label>
                    </div>
                  ))}
                </div>
                {additionalGuest.dietary.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {additionalGuest.dietary.map((dietary, dietaryIndex) => (
                      <Badge
                        key={dietaryIndex}
                        variant="outline"
                        className="flex items-center gap-1 bg-green-50 border-green-200 text-green-800"
                      >
                        {dietary}
                        <X
                          className="h-3 w-3 cursor-pointer"
                          onClick={() => {
                            const newGuests = [...formData.additionalGuests];
                            newGuests[index] = {
                              ...newGuests[index],
                              dietary: newGuests[index].dietary.filter(
                                (c) => c !== dietary,
                              ),
                            };
                            setFormData((prev) => ({
                              ...prev,
                              additionalGuests: newGuests,
                            }));
                          }}
                        />
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              {/* Disability Requirements */}
              <div className="space-y-2">
                <Label className="text-sm">Accessibility Needs</Label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {commonDisability.map((disability) => (
                    <div
                      key={disability}
                      className="flex items-center space-x-2"
                    >
                      <Checkbox
                        id={`${disability}-${index}`}
                        checked={additionalGuest.disability.includes(
                          disability,
                        )}
                        onCheckedChange={(
                          checked: boolean | "indeterminate",
                        ) => {
                          const newGuests = [...formData.additionalGuests];
                          if (checked) {
                            newGuests[index] = {
                              ...newGuests[index],
                              disability: [
                                ...newGuests[index].disability,
                                disability,
                              ],
                            };
                          } else {
                            newGuests[index] = {
                              ...newGuests[index],
                              disability: newGuests[index].disability.filter(
                                (c) => c !== disability,
                              ),
                            };
                          }
                          setFormData((prev) => ({
                            ...prev,
                            additionalGuests: newGuests,
                          }));
                        }}
                      />
                      <Label
                        htmlFor={`${disability}-${index}`}
                        className="text-sm"
                      >
                        {disability}
                      </Label>
                    </div>
                  ))}
                </div>
                {additionalGuest.disability.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {additionalGuest.disability.map(
                      (disability, disabilityIndex) => (
                        <Badge
                          key={disabilityIndex}
                          variant="outline"
                          className="flex items-center gap-1 bg-blue-50 border-blue-200 text-blue-800"
                        >
                          {disability}
                          <X
                            className="h-3 w-3 cursor-pointer"
                            onClick={() => {
                              const newGuests = [...formData.additionalGuests];
                              newGuests[index] = {
                                ...newGuests[index],
                                disability: newGuests[index].disability.filter(
                                  (c) => c !== disability,
                                ),
                              };
                              setFormData((prev) => ({
                                ...prev,
                                additionalGuests: newGuests,
                              }));
                            }}
                          />
                        </Badge>
                      ),
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Additional Notes</Label>
        <Textarea
          id="notes"
          value={formData.notes}
          onChange={(e) =>
            setFormData((prev) => ({ ...prev, notes: e.target.value }))
          }
          placeholder="Any special requests, medical conditions, or other information we should know..."
          rows={3}
        />
      </div>

      <Button
        className="w-full"
        size="lg"
        onClick={onSubmit}
        disabled={isLoading || !formData.name || !formData.email}
      >
        {isLoading ? "Submitting..." : "Submit RSVP"}
      </Button>
    </div>
  );
};
