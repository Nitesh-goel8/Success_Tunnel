import { teamMembers } from "@/constants/stats";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";

export default function AdminTeamPage() {
  return (
    <div>
      <h1 className="font-heading text-3xl font-bold text-primary mb-8">Team Members</h1>

      <div className="grid md:grid-cols-2 gap-4">
        {teamMembers.map((member) => (
          <Card key={member.name}>
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0">
                <Image src={member.image} alt={member.name} fill className="object-cover" sizes="56px" />
              </div>
              <div>
                <CardTitle className="text-base">{member.name}</CardTitle>
                <p className="text-xs text-secondary font-medium">{member.role}</p>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-text-muted">{member.bio}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
